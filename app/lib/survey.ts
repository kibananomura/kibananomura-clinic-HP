import { trackLineClick } from "./line-track";

/**
 * 診療時間・曜日アンケート（Googleフォーム）。
 * 最後の任意の問い「何で知りましたか」（entry.1744693976、2026-12-17 追加）で
 * 「ホームページ・所長ブログ」が選ばれた状態で開く（事前入力リンク）。答える人は選び直せる。
 * 短いURL（forms.gle）だと事前入力が付かないので、長いURLを使う。
 */
export const SURVEY_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSd4mOtR0iXcNq8WzEuyQXsDyy4fQgQ8aX-kFhDC9X51peFijA/viewform?usp=pp_url&entry.1744693976=" +
  encodeURIComponent("ホームページ・所長ブログ");

/**
 * HP上のアンケートの入口が押されたことを数える（2026-12-17 Muse提案・所長承認）。
 * Googleフォームは URL の utm を回答に残さないため、HP側でどの入口から進んだかを数える。
 * 記録先は公式LINEボタンと同じ line_clicks（場所の記号に survey_ を付けて区別する。名前・連絡先は送らない）。
 */
export function trackSurveyClick(place: "top_banner" | "blog_end" | "footer" | "sns_page" | "hero_mobile") {
  trackLineClick(`survey_${place}`);
}

/** アンケートの締め切り（2027年2月28日まで。2026-12-14 所長決定）。過ぎたら期間限定の入口を出さない */
export const SURVEY_DEADLINE = new Date("2027-03-01T00:00:00+09:00");
export function isSurveyOpen(now: Date = new Date()) {
  return now < SURVEY_DEADLINE;
}
