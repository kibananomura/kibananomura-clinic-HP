import { createHash } from "node:crypto";
import { isAllowedOrigin } from "../../lib/chatbot-server";
import { getUpcoming } from "../../lib/blog";

/**
 * 「近日公開の記事」ページ（/blog/upcoming）の「早く読みたい」を受け取り、開業支援チームの Supabase（blog_upcoming_votes）に記録する。
 * 数はHPには表示しない（多い記事は公開を早めることがある。訪問者の興味の集計にも使う）。
 * 名前・連絡先は受け取らず、同じ人の二重押しを防ぐための記号だけを作る。
 */
export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return Response.json({ error: "forbidden" }, { status: 403 });
  const url = process.env.CHATBOT_LOG_SUPABASE_URL;
  const key = process.env.CHATBOT_LOG_SUPABASE_KEY;
  if (!url || !key) return Response.json({ error: "not configured" }, { status: 503 });

  let body: { slug?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid body" }, { status: 400 });
  }
  const slug = typeof body.slug === "string" ? body.slug : "";
  const post = /^[a-z0-9-]{1,80}$/.test(slug) ? getUpcoming(slug) : undefined;
  if (!post) return Response.json({ error: "invalid body" }, { status: 400 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const ua = request.headers.get("user-agent") ?? "";
  const client = createHash("sha256").update(`${key}|${ip}|${ua}|upcoming|${slug}`).digest("hex");

  const res = await fetch(`${url}/rest/v1/rpc/log_blog_upcoming_vote`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify({ p_slug: slug, p_title: post.ja.title, p_client: client }),
  }).catch(() => null);
  if (!res?.ok) console.error("blog upcoming vote log failed", res?.status);
  return Response.json({ ok: true });
}
