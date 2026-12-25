/**
 * 実用資料（/materials）の一覧。資料が増えたらここに1件ずつ足す。
 * LINEリッチメニュー「おすすめ！」タブの「実用資料」から飛ぶ（2026-12-11 所長決定。2026-12-25 所長指示で「プレゼント」の言い方はやめた）。
 */
export type Material = {
  slug: string;
  title: string;
  lead: string;
  tag: string;
  relatedBlog?: string;
};

export const MATERIALS: Material[] = [
  {
    slug: "kodomo-netsu",
    title: "子どもの発熱・受診の目安フローチャート",
    lead: "夜中に子どもが熱を出したとき、「今すぐ受診？朝まで待てる？」を順番にたどって確かめられます。印刷して冷蔵庫に貼っておくのもおすすめです。",
    tag: "子どもの健康",
    relatedBlog: "kodomo-netsu-jushin",
  },
];
