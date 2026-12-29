import { createHash } from "node:crypto";
import { isAllowedOrigin } from "../../lib/chatbot-server";
import { currentRound, isValidChoice } from "../../lib/blog-vote";

/**
 * 所長ブログ末尾の投票（/blog/vote）。
 * GET  ?round=YYYY.MM.DD → その回の①の票数と、②ジャンルの積み上げの票数（HPに表示する。毎朝の予約公開も①の結果をここから読む）
 * POST {round, question, choice} → 開業支援チームの Supabase（blog_next_votes）に記録。受け付けるのは、いまの回だけ
 * 名前・連絡先は受け取らず、同じ人の二重押しを防ぐための記号だけを作る（選び直すと上書き）。
 */

function supabase() {
  const url = process.env.CHATBOT_LOG_SUPABASE_URL;
  const key = process.env.CHATBOT_LOG_SUPABASE_KEY;
  return url && key ? { url, key } : undefined;
}

export async function GET(request: Request) {
  const db = supabase();
  if (!db) return Response.json({ error: "not configured" }, { status: 503 });
  const round = new URL(request.url).searchParams.get("round") ?? "";
  if (!/^\d{4}\.\d{2}\.\d{2}$/.test(round)) return Response.json({ error: "invalid round" }, { status: 400 });

  const res = await fetch(`${db.url}/rest/v1/rpc/blog_next_vote_counts`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: db.key, Authorization: `Bearer ${db.key}` },
    body: JSON.stringify({ p_round: round }),
    cache: "no-store",
  }).catch(() => null);
  if (!res?.ok) return Response.json({ error: "unavailable" }, { status: 502 });

  const rows = (await res.json()) as { question: string; choice: string; votes: number }[];
  const next: Record<string, number> = {};
  const genre: Record<string, number> = {};
  for (const r of rows) (r.question === "next" ? next : genre)[r.choice] = Number(r.votes);
  return Response.json({ round, next, genre }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return Response.json({ error: "forbidden" }, { status: 403 });
  const db = supabase();
  if (!db) return Response.json({ error: "not configured" }, { status: 503 });

  let body: { round?: unknown; question?: unknown; choice?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid body" }, { status: 400 });
  }
  const round = currentRound();
  const question = typeof body.question === "string" ? body.question : "";
  const choice = typeof body.choice === "string" ? body.choice : "";
  // 前の日の投票ページから送られたものは受け付けない（その回は締め切り）
  if (!round || body.round !== round.round) return Response.json({ error: "closed" }, { status: 409 });
  if (!isValidChoice(round, question, choice)) return Response.json({ error: "invalid body" }, { status: 400 });

  // 同じ接続元・同じ回・同じ質問は1票。接続元は Vercel が付ける x-real-ip（なければ x-forwarded-for の最後の値）
  const xff = request.headers.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];
  const ip = request.headers.get("x-real-ip")?.trim() || xff[xff.length - 1] || "unknown";
  const client = createHash("sha256").update(`${db.key}|${ip}|next-vote|${round.round}|${question}`).digest("hex");

  const res = await fetch(`${db.url}/rest/v1/rpc/log_blog_next_vote`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: db.key, Authorization: `Bearer ${db.key}` },
    body: JSON.stringify({ p_round: round.round, p_question: question, p_choice: choice, p_client: client }),
  }).catch(() => null);
  if (!res?.ok) {
    console.error("blog next vote log failed", res?.status);
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
