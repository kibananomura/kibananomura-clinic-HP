import { trackLineClick } from "./line-track";

/** 診療時間・曜日アンケート（Googleフォーム） */
export const SURVEY_FORM_URL =
  "https://forms.gle/i5YCRkvWt2quXaxU7";

/**
 * HP上のアンケートの入口が押されたことを数える（2026-12-17 Muse提案・所長承認）。
 * Googleフォームは URL の utm を回答に残さないため、HP側でどの入口から進んだかを数える。
 * 記録先は公式LINEボタンと同じ line_clicks（場所の記号に survey_ を付けて区別する。名前・連絡先は送らない）。
 */
export function trackSurveyClick(place: "top_banner" | "blog_end" | "footer" | "sns_page") {
  trackLineClick(`survey_${place}`);
}
