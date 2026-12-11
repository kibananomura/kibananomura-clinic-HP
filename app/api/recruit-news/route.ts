import { createHash } from "node:crypto";
import { isAllowedOrigin } from "../../lib/chatbot-server";
import { normalizeSurname } from "../../lib/recruit-news-name";

/**
 * 面接を受けた方へのお知らせ（画面は app/recruit-news）。
 * お知らせの本文も、登録した方の一覧も、このコード（公開リポジトリ）には置かない。
 * 正しいパスワード（名字のローマ字）のときだけ、Supabase の candidate_board_read が本文を返す。
 * 登録・お知らせの追加は 開業支援チーム/scripts/recruit-news.py。
 */

const tries = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (tries.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  recent.push(now);
  tries.set(ip, recent);
  return recent.length > 10;
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return Response.json({ error: "forbidden" }, { status: 403 });
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const xff = request.headers.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];
  const ip = request.headers.get("x-real-ip")?.trim() || xff[xff.length - 1] || "unknown";
  if (tooMany(ip)) return Response.json({ status: "busy" }, { status: 429 });

  const name = typeof body.password === "string" ? normalizeSurname(body.password.slice(0, 40)) : "";
  if (name.length < 2) return Response.json({ status: "invalid" });

  const url = process.env.CHATBOT_LOG_SUPABASE_URL;
  const key = process.env.CHATBOT_LOG_SUPABASE_KEY;
  if (!url || !key) return Response.json({ status: "error" }, { status: 503 });
  const res = await fetch(`${url}/rest/v1/rpc/candidate_board_read`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify({ p_name_hash: createHash("sha256").update(`kibana-recruit-news:${name}`).digest("hex") }),
    cache: "no-store",
  }).catch(() => null);
  if (!res?.ok) {
    console.error("recruit news rpc failed", res?.status);
    return Response.json({ status: "error" }, { status: 503 });
  }
  return Response.json(await res.json());
}
