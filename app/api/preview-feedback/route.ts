import { createHash } from "node:crypto";
import { isAllowedOrigin } from "../../lib/chatbot-server";

/**
 * 開所後HPの見本（/preview）の「この見本、どうでしたか？」を、開業支援チームの Supabase（preview_feedback）に記録する。
 * 名前・連絡先・自由記述は受け取らない。1台1回にするための記号（IP＋ブラウザから作り、元に戻せない）だけ作る。2026-12-13
 */
const AMOUNTS = ["just", "many", "few"];
const WANTS = ["status", "hours", "symptoms", "access", "other"];

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return Response.json({ error: "forbidden" }, { status: 403 });
  const url = process.env.CHATBOT_LOG_SUPABASE_URL;
  const key = process.env.CHATBOT_LOG_SUPABASE_KEY;
  if (!url || !key) return Response.json({ error: "not configured" }, { status: 503 });

  let body: { found?: unknown; amount?: unknown; want?: unknown; device?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid body" }, { status: 400 });
  }
  const { found, amount, want, device } = body;
  if (
    typeof found !== "boolean" ||
    typeof amount !== "string" || !AMOUNTS.includes(amount) ||
    typeof want !== "string" || !WANTS.includes(want) ||
    (device !== "mobile" && device !== "pc")
  )
    return Response.json({ error: "invalid body" }, { status: 400 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const ua = request.headers.get("user-agent") ?? "";
  const client = createHash("sha256").update(`${key}|${ip}|${ua}|preview`).digest("hex");

  const res = await fetch(`${url}/rest/v1/rpc/log_preview_feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify({ p_client: client, p_found: found, p_amount: amount, p_want: want, p_device: device }),
  }).catch(() => null);
  if (!res?.ok) console.error("preview feedback log failed", res?.status);
  return Response.json({ ok: true });
}
