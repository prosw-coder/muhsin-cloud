export interface Env { DB: D1Database; ADMIN_PASSWORD: string; SESSION_SECRET: string; }
const COOKIE = "mc_admin";
const encoder = new TextEncoder();
async function sign(value: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(value)));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
export async function issueSession(secret: string) {
  const payload = btoa(JSON.stringify({ exp: Date.now() + 8 * 60 * 60 * 1000 })).replace(/=+$/,"");
  return payload + "." + await sign(payload, secret);
}
export async function validSession(request: Request, secret: string) {
  const raw = request.headers.get("Cookie") || "";
  const token = raw.split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="))?.slice(COOKIE.length+1);
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || signature !== await sign(payload, secret)) return false;
  try { const data = JSON.parse(atob(payload)); return typeof data.exp === "number" && data.exp > Date.now(); } catch { return false; }
}
export function cookie(value: string, maxAge: number) {
  return `${COOKIE}=${value}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${maxAge}`;
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("Origin");
  return !origin || origin === new URL(request.url).origin;
}
export async function passwordMatches(input: string, expected: string) {
  const digest = async (s: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(s)));
  const [a,b] = await Promise.all([digest(input),digest(expected)]);
  return a.length===b.length && a.reduce((n,v,i)=>n|(v^b[i]),0)===0;
}