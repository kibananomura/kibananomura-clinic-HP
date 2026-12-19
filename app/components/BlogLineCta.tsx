"use client";

import LineButton from "./LineButton";
import LineQr from "./LineQr";

/**
 * 所長ブログの記事の最後に出す公式LINEの案内（2026-12-13 所長承認、2026-12-19 文面を直し1に差し替え・所長承認）。
 * 検索から記事に来た人に「次の一歩」を示す。金銭的な特典・「プレゼント」の言い方は書かない。押し付けない。
 * リンクには utm_source=blog&utm_medium=article_end&utm_campaign=<記事のslug> を付ける。
 */
export default function BlogLineCta({ lang, slug, className = "" }: { lang: "ja" | "en"; slug: string; className?: string }) {
  const en = lang === "en";
  return (
    <aside className={`rounded-[1.75rem] border-2 border-line/30 bg-[#f1fbf4] p-6 sm:p-8 ${className}`}>
      <p className="text-xs font-bold tracking-wider text-[#06A045]">{en ? "OFFICIAL LINE" : "公式LINE"}</p>
      <p className="jp-wrap mt-2 text-[15px] leading-relaxed text-ink/85">
        {en
          ? "When infections in Miyazaki City change significantly, we will let you know first on our official LINE. Invitations to our open house also go to registered friends first."
          : "宮崎市で感染症が大きく動いたときは、公式LINEで先にお知らせします。内覧会のご案内も、登録の方へ先にお届けします。"}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-6">
        <LineButton
          label={en ? "Add our official LINE" : "公式LINEに登録する"}
          place="blog_end"
          utm={{ utm_source: "blog", utm_medium: "article_end", utm_campaign: slug }}
        />
        <LineQr caption={en ? "On a computer? Scan with your phone" : "パソコンの方はスマホで読み取り"} className="text-ink/60" />
      </div>
      <p className="mt-4 text-xs text-ink/50">
        {en ? "Opening October 1, 2027. Messages are sent only when needed." : "2027年10月1日開所予定。お知らせは必要なときだけお送りします。"}
      </p>
    </aside>
  );
}
