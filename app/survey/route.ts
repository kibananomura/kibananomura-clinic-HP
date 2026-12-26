import { after } from "next/server";
import { SURVEY_FORM_BASE, SURVEY_SOURCES } from "../lib/survey";

/**
 * アンケートの中継（2026-12-26 所長指示）。画面は出さず、すぐに Google フォームへ転送する。
 * - /survey?from=instagram のように媒体を付けると、
 *   ①押された回数を line_clicks に「survey_link_媒体」として数え（転送のあとで書くので遅くならない）
 *   ②フォームの「何で知りましたか」をその媒体が選ばれた状態で開く
 * - from がない・知らない値のときは、これまでどおり「ホームページ・所長ブログ」で開く（数える記号は survey_link_none）
 * - リンクのプレビューを作るための機械のアクセスは数えない。名前・IP・連絡先は保存しない
 */
const BOT_UA =
  /bot|crawl|spider|facebookexternalhit|facebot|line-poker|preview|whatsapp|telegram|slack|discord|skype|headless|curl|wget|python|go-http|axios|node-fetch|okhttp|java\//i;

export function GET(request: Request) {
  const url = new URL(request.url);
  const from = (url.searchParams.get("from") ?? "").toLowerCase();
  const known = Object.prototype.hasOwnProperty.call(SURVEY_SOURCES, from);
  const choice = known ? SURVEY_SOURCES[from as keyof typeof SURVEY_SOURCES] : SURVEY_SOURCES.hp;
  const dest = `${SURVEY_FORM_BASE}&entry.1744693976=${encodeURIComponent(choice)}`;

  const ua = request.headers.get("user-agent") ?? "";
  if (ua && !BOT_UA.test(ua)) {
    const place = `survey_link_${known ? from : "none"}`;
    after(async () => {
      const sb = process.env.CHATBOT_LOG_SUPABASE_URL;
      const key = process.env.CHATBOT_LOG_SUPABASE_KEY;
      if (!sb || !key) return;
      const res = await fetch(`${sb}/rest/v1/rpc/log_line_click`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
        body: JSON.stringify({ p_place: place, p_page: "/survey" }),
      }).catch(() => null);
      if (!res?.ok) console.error("survey link log failed", res?.status);
    });
  }

  return new Response(null, {
    status: 302,
    headers: { Location: dest, "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}
