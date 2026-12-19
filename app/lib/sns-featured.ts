/**
 * Instagram で紹介した記事・ページの一覧（新しい順）。/sns ページの上に並ぶ。
 * Instagram は投稿の本文のリンクが押せないため、プロフィールのリンクを /sns にして、
 * 「続きはプロフィールのリンクから」で来た人が、読みたい記事にすぐ届くようにする。
 * Instagram のストック（開業支援チーム/book/instagram/stock/）を投稿したら、ここの先頭に足す。
 */
export type SnsFeatured = { slug?: string; href?: string; ja?: string; en?: string };

export const SNS_FEATURED: SnsFeatured[] = [
  { slug: "kaicho-mattan-en" }, // 2026-12-06 リール「外科医が見るところ」。記事の中に約10分の本編動画を埋め込み済み
  { href: "/first-visit", ja: "初診の方へ（キバナビへの質問から書き足しました）", en: "For first-time patients (updated from questions to Kibanavi)" },
  { href: "/kansen", ja: "宮崎市の感染症の流行状況（毎週更新）", en: "Infections in Miyazaki City (updated weekly)" },
  { slug: "yasete-iru-noni-ldl" },
  { slug: "kansen-dousen-bunri" },
  { slug: "flu-vaccine-timing" },
  { slug: "kizu-shoudoku" },
  { slug: "kibana-no-namae" },
];
