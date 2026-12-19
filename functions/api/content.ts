import { sameOrigin, validSession, type Env } from "../_lib/auth";
type Kind = "video"|"prompt"|"tool";
const allowed = new Set<Kind>(["video","prompt","tool"]);
export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  try {
    const { results } = await env.DB.prepare("SELECT id, kind, title, description, body, url, category, thumbnail, created_at FROM content_items WHERE published = 1 ORDER BY created_at DESC").all();
    return Response.json({ items:results }, { headers:{ "Cache-Control":"public, max-age=60, s-maxage=300" } });
  } catch { return Response.json({ items:[], error:"Content database is not ready" }, { status:503 }); }
};
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!sameOrigin(request) || !await validSession(request,env.SESSION_SECRET)) return new Response("Unauthorized",{status:401});
  try {
    const x = await request.json() as Record<string,unknown>;
    if (!allowed.has(x.kind as Kind) || typeof x.title!=="string" || !x.title.trim() || x.title.length>140 || typeof x.description!=="string" || x.description.length>600)
      return Response.json({error:"Invalid content fields"},{status:400});
    const fields = ["body","url","category","thumbnail"] as const;
    const value = (k:typeof fields[number]) => typeof x[k]==="string" ? String(x[k]).slice(0,k==="body"?12000:1000) : null;
    const result = await env.DB.prepare("INSERT INTO content_items (kind,title,description,body,url,category,thumbnail,published) VALUES (?,?,?,?,?,?,?,?)")
      .bind(x.kind,x.title.trim(),x.description.trim(),value("body"),value("url"),value("category"),value("thumbnail"),x.published===false?0:1).run();
    return Response.json({ok:true,id:result.meta.last_row_id},{status:201});
  } catch { return Response.json({error:"Could not save content"},{status:500}); }
};
export const onRequestPut: PagesFunction<Env> = async ({ request, env }) => {
  if (!sameOrigin(request) || !await validSession(request,env.SESSION_SECRET)) return new Response("Unauthorized",{status:401});
  try {
    const x = await request.json() as Record<string,unknown>;
    if (!Number.isInteger(x.id) || !allowed.has(x.kind as Kind) || typeof x.title!=="string" || !x.title.trim() || typeof x.description!=="string")
      return Response.json({error:"Invalid content fields"},{status:400});
    const get=(k:string,max:number)=>typeof x[k]==="string"?String(x[k]).slice(0,max):null;
    await env.DB.prepare("UPDATE content_items SET kind=?,title=?,description=?,body=?,url=?,category=?,thumbnail=?,published=? WHERE id=?")
      .bind(x.kind,x.title.trim().slice(0,140),x.description.trim().slice(0,600),get("body",12000),get("url",1000),get("category",1000),get("thumbnail",1000),x.published===false?0:1,x.id).run();
    return Response.json({ok:true});
  } catch { return Response.json({error:"Could not update content"},{status:500}); }
};
export const onRequestDelete: PagesFunction<Env> = async ({ request, env }) => {
  if (!sameOrigin(request) || !await validSession(request,env.SESSION_SECRET)) return new Response("Unauthorized",{status:401});
  try {
    const id = Number(new URL(request.url).searchParams.get("id"));
    if (!Number.isSafeInteger(id)||id<1) return new Response("Invalid id",{status:400});
    await env.DB.prepare("DELETE FROM content_items WHERE id=?").bind(id).run();
    return Response.json({ok:true});
  } catch { return Response.json({error:"Could not delete content"},{status:500}); }
};