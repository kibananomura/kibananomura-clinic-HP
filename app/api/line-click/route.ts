import { isAllowedOrigin } from "../../lib/chatbot-server";

/**
 * 公式LINEのボタンが押された回数を、開業支援チームの Supabase（line_clicks）に記録する。
 * 保存するのはボタンの場所の記号とページのパスだけ（IP・名前・連絡先は保存しない）。2026-12-13
 */
export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return Response.json({ error: "forbidden" }, { status: 403 });
  const url = process.env.CHATBOT_LOG_SUPABASE_URL;
  const key = process.env.CHATBOT_LOG_SUPABASE_KEY;
  if (!url || !key) return Response.json({ error: "not configured" }, { status: 503 });

  let body: { place?: unknown; page?: unknown };
  try {
    body = JSON.parse(await request.text());
  } catch {
    return Response.json({ error: "invalid body" }, { status: 400 });
  }
  const place = typeof body.place === "string" && /^[a-z_]{1,30}$/.test(body.place) ? body.place : "";
  const page = typeof body.page === "string" ? body.page.slice(0, 150) : "";
  if (!place) return Response.json({ error: "invalid body" }, { status: 400 });

  const res = await fetch(`${url}/rest/v1/rpc/log_line_click`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify({ p_place: place, p_page: page }),
  }).catch(() => null);
  if (!res?.ok) console.error("line click log failed", res?.status);
  return Response.json({ ok: true });
}
