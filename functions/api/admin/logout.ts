import { cookie, sameOrigin, type Env } from "../../_lib/auth";
export const onRequestPost: PagesFunction<Env> = async ({ request }) => {
  if (!sameOrigin(request)) return new Response("Forbidden", { status:403 });
  return Response.json({ ok:true }, { headers:{ "Set-Cookie":cookie("",0), "Cache-Control":"no-store" } });
};