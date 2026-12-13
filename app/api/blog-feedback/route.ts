import { createHash } from "node:crypto";
import { isAllowedOrigin } from "../../lib/chatbot-server";
import { getPost } from "../../lib/blog";
import { getDisease } from "../../lib/diseases-data";
import { getSymptom } from "../../lib/symptoms-data";

/**
 * 所長ブログの「この記事は役に立ちましたか？」の回答を受け取り、開業支援チームの Supabase（blog_feedback）に記録する。
 * 病気・症状の解説ページの「知りたいことは分かりましたか？」も同じ表に入れる（slug は disease--〇〇／symptom--〇〇、題名の頭に「病気：」「症状：」）。
 * 数はHPには表示しない（所長がダッシュボードで見る）。名前・連絡先は受け取らず、同じ人の二重投票を防ぐための記号だけを作る。
 */
export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return Response.json({ error: "forbidden" }, { status: 403 });
  const url = process.env.CHATBOT_LOG_SUPABASE_URL;
  const key = process.env.CHATBOT_LOG_SUPABASE_KEY;
  if (!url || !key) return Response.json({ error: "not configured" }, { status: 503 });

  let body: { slug?: unknown; helpful?: unknown; kind?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid body" }, { status: 400 });
  }
  const slug = typeof body.slug === "string" ? body.slug : "";
  const kind = body.kind === "disease" || body.kind === "symptom" ? body.kind : "blog";
  const okSlug = /^[a-z0-9-]{1,60}$/.test(slug);
  let title: string | undefined;
  if (okSlug && kind === "blog") title = getPost(slug)?.ja.title;
  if (okSlug && kind === "disease") { const d = getDisease(slug); title = d && `病気：${d.title}`; }
  if (okSlug && kind === "symptom") { const s = getSymptom(slug); title = s && `症状：${s.title}`; }
  if (!title || typeof body.helpful !== "boolean") return Response.json({ error: "invalid body" }, { status: 400 });
  const key2 = kind === "blog" ? slug : `${kind}--${slug}`;

  // 同じ人（IP＋ブラウザ）・同じ記事を見分けるための記号。元の値には戻せないようにする
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const ua = request.headers.get("user-agent") ?? "";
  const client = createHash("sha256").update(`${key}|${ip}|${ua}|${key2}`).digest("hex");

  const res = await fetch(`${url}/rest/v1/rpc/log_blog_feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify({ p_slug: key2, p_title: title, p_helpful: body.helpful, p_client: client }),
  }).catch(() => null);
  if (!res?.ok) console.error("blog feedback log failed", res?.status);
  return Response.json({ ok: true });
}
