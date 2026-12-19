import { sameOrigin, validSession, type Env } from "../_lib/auth";
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!sameOrigin(request)) return new Response("Forbidden",{status:403});
  try {
    const x = await request.json() as { visitorId?:unknown; event?:unknown; contentId?:unknown; contentTitle?:unknown };
    if (typeof x.visitorId!=="string" || !/^[a-zA-Z0-9_-]{12,80}$/.test(x.visitorId) || !["visit","video_view"].includes(String(x.event)))
      return new Response("Invalid event",{status:400});
    const id = Number.isSafeInteger(x.contentId) ? Number(x.contentId) : null;
    if (x.event==="video_view" && (!id || id<1)) return new Response("Invalid video",{status:400});
    if (x.event==="video_view") {
      await env.DB.prepare("INSERT INTO analytics_events(visitor_id,event_type,content_id,content_title) VALUES(?,?,?,?)").bind(x.visitorId,"video_view",id,typeof x.contentTitle==="string"?x.contentTitle.slice(0,140):"درس").run();
    } else {
      await env.DB.prepare("INSERT INTO analytics_events(visitor_id,event_type) SELECT ?, 'visit' WHERE NOT EXISTS (SELECT 1 FROM analytics_events WHERE visitor_id=? AND event_type='visit' AND created_at >= strftime('%Y-%m-%d','now'))").bind(x.visitorId,x.visitorId).run();
    }
    return Response.json({ok:true},{headers:{"Cache-Control":"no-store"}});
  } catch { return new Response("Analytics unavailable",{status:503}); }
};
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  if (!await validSession(request,env.SESSION_SECRET)) return new Response("Unauthorized",{status:401});
  try {
    const [visitors,views,today,top] = await Promise.all([
      env.DB.prepare("SELECT COUNT(DISTINCT visitor_id) AS total FROM analytics_events WHERE event_type='visit'").first<{total:number}>(),
      env.DB.prepare("SELECT COUNT(*) AS total FROM analytics_events WHERE event_type='video_view'").first<{total:number}>(),
      env.DB.prepare("SELECT COUNT(DISTINCT visitor_id) AS total FROM analytics_events WHERE event_type='visit' AND created_at >= strftime('%Y-%m-%d','now')").first<{total:number}>(),
      env.DB.prepare("SELECT content_id AS id,MAX(content_title) AS title,COUNT(*) AS views FROM analytics_events WHERE event_type='video_view' GROUP BY content_id ORDER BY views DESC LIMIT 8").all()
    ]);
    return Response.json({visitors:visitors?.total||0,views:views?.total||0,today:today?.total||0,topVideos:top.results||[]},{headers:{"Cache-Control":"no-store"}});
  } catch { return Response.json({error:"Analytics database is not ready"},{status:503}); }
};
