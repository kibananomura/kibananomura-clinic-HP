import { trackLineClick } from "./line-track";

/**
 * 診療時間・曜日アンケート（Googleフォーム）。
 * 最後の任意の問い「何で知りましたか」（entry.1744693976、2026-12-17 追加）で
 * 「ホームページ・所長ブログ」が選ばれた状態で開く（事前入力リンク）。答える人は選び直せる。
 * 短いURL（forms.gle）だと事前入力が付かないので、長いURLを使う。
 */
export const SURVEY_FORM_BASE =
  "https://docs.google.com/forms/d/e/1FAIpQLSd4mOtR0iXcNq8WzEuyQXsDyy4fQgQ8aX-kFhDC9X51peFijA/viewform?usp=pp_url";
export const SURVEY_FORM_URL = SURVEY_FORM_BASE + "&entry.1744693976=" + encodeURIComponent("ホームページ・所長ブログ");

/**
 * 外（SNS・LINE・紙）で配るリンク https://www.kibananomura.jp/survey?from=〇〇 の「〇〇」と、
 * フォームで最初から選ぶ選択肢（フォームの選択肢の文字と完全に同じにする）。app/survey/route.ts で使う
 */
export const SURVEY_SOURCES = {
  line: "公式LINE",
  instagram: "Instagram",
  facebook: "Facebook",
  hp: "ホームページ・所長ブログ",
  // family は熊野堂地班の回覧板のQRで配り済み（2026-12-27 Muse依頼・所長指示）。家族・知人へのシェアは share を使う
  family: "自治会の回覧板",
  // 熊野自治会の全体版・周辺自治会（宮ケ田瀬・下原など）の版。フォームの選択肢は同じ「自治会の回覧板」、押された回数だけ分けて数える（2026-12-28 所長決定、12/30 配布）
  kumano: "自治会の回覧板",
  kinrin: "自治会の回覧板",
  // 青島自治会の回覧版のチラシ（2026-12-31 Muse依頼。所長添削待ち・印刷前）
  aoshima: "自治会の回覧板",
  share: "家族・知人などから人づてに",
  poster: "建設地のポスター",
  dental: "歯科医院のポスター",
} as const;

/**
 * フォームに選択肢がない媒体は「その他」を選び、横の欄に文字を入れた状態で開く（2026-12-30 Muse依頼）。
 * 押された回数は SURVEY_SOURCES と同じく survey_link_媒体 で数える。
 */
export const SURVEY_OTHER_SOURCES = {
  // 地域包括支援センター・木花地域センターあての年賀はがきのQR（2026-12-30 投函）
  nengajo: "年賀状",
} as const;

/** /survey?from=〇〇 の〇〇から、開くフォームのURLを作る。知らない値なら null（呼ぶ側で「ホームページ・所長ブログ」にする） */
export function surveyFormUrlFor(from: string): string | null {
  if (Object.prototype.hasOwnProperty.call(SURVEY_SOURCES, from)) {
    return `${SURVEY_FORM_BASE}&entry.1744693976=${encodeURIComponent(SURVEY_SOURCES[from as keyof typeof SURVEY_SOURCES])}`;
  }
  if (Object.prototype.hasOwnProperty.call(SURVEY_OTHER_SOURCES, from)) {
    const text = SURVEY_OTHER_SOURCES[from as keyof typeof SURVEY_OTHER_SOURCES];
    return `${SURVEY_FORM_BASE}&entry.1744693976=__other_option__&entry.1744693976.other_option_response=${encodeURIComponent(text)}`;
  }
  return null;
}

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
