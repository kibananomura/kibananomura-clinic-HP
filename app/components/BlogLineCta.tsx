"use client";

import LineButton from "./LineButton";
import LineQr from "./LineQr";

/**
 * 所長ブログの記事の最後に出す公式LINEの案内（2026-12-13 所長承認）。
 * 検索から記事に来た人に「次の一歩」を示す。理由は決定済みの登録メリット（金銭的な特典は書かない）。
 */
export default function BlogLineCta({ lang, className = "" }: { lang: "ja" | "en"; className?: string }) {
  const en = lang === "en";
  return (
    <aside className={`rounded-[1.75rem] border-2 border-line/30 bg-[#f1fbf4] p-6 sm:p-8 ${className}`}>
      <p className="text-xs font-bold tracking-wider text-[#06A045]">{en ? "OFFICIAL LINE" : "公式LINE"}</p>
      <h2 className="mt-1 text-lg font-bold text-ink sm:text-xl">
        {en ? "Get updates from Kibana Nomura Clinic on LINE" : "木花のむら診療所の公式LINEで、先にお届けします"}
      </h2>
      <ul className="mt-3 space-y-1 text-sm leading-relaxed text-ink/80">
        <li>・{en ? "Early notice when local infections change sharply" : "感染症の大きな変化を、いち早くお知らせ"}</li>
        <li>・{en ? "Advance invitation to our open house" : "内覧会のご案内を先にお届け"}</li>
        <li>・{en ? "Printable guide: when to see a doctor for a child's fever" : "「子どもの発熱、受診の目安」の資料をお送りします"}</li>
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-6">
        <LineButton label={en ? "Add us on LINE" : "LINEで友だち追加"} place="blog_end" />
        <LineQr caption={en ? "On a computer? Scan with your phone" : "パソコンの方はスマホで読み取り"} className="text-ink/60" />
      </div>
      <p className="mt-4 text-xs text-ink/50">
        {en ? "Opening October 1, 2027. Messages are sent only when needed." : "2027年10月1日開所予定。お知らせは必要なときだけお送りします。"}
      </p>
    </aside>
  );
}
