import { cookie, issueSession, passwordMatches, sameOrigin, type Env } from "../../_lib/auth";
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!sameOrigin(request)) return new Response("Forbidden", { status: 403 });
  if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) return Response.json({ error:"Admin secrets are not configured" }, { status:503 });
  try {
    const body = await request.json() as { password?: string };
    if (typeof body.password !== "string" || body.password.length > 256 || !await passwordMatches(body.password, env.ADMIN_PASSWORD))
      return Response.json({ error:"Invalid credentials" }, { status:401 });
    const token = await issueSession(env.SESSION_SECRET);
    return Response.json({ ok:true }, { headers:{ "Set-Cookie":cookie(token,28800), "Cache-Control":"no-store" } });
  } catch { return Response.json({ error:"Invalid request" }, { status:400 }); }
};