import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "../lib/brand";
import LineLink from "../components/LineLink";
import LineQr from "../components/LineQr";

// Instagram のプロフィールに line.me のリンクを直接入れられないため（2026-12-13）、
// プロフィールからはこのページへ案内し、ここから公式LINEの友だち追加へ進んでもらう。
export const metadata: Metadata = {
  title: `公式LINEのご案内 | ${BRAND.ja.titleSuffix}`,
  description:
    "木花のむら診療所（宮崎市熊野、2027年10月1日開所予定）の公式LINE。感染症の大きな変化のお知らせ、内覧会の先行案内、実用資料をお届けします。",
  alternates: { canonical: "/line" },
  robots: { index: false, follow: true },
};

const BENEFITS = [
  { title: "感染症の大きな変化を、いち早く", body: "宮崎県の感染症の週報で大きな変化があったとき、ホームページより先にお知らせします。" },
  { title: "内覧会を先にご案内", body: "開所前の内覧会のご案内を、公式LINEで先にお届けします。" },
  { title: "実用資料をお届け", body: "「子どもの発熱、受診の目安」など、ご家庭で使える資料をお送りします。" },
  { title: "開所後のホームページを、ひと足先に", body: "開所後のホームページの見本を、友だちの方に先に公開しています。ご意見もお聞かせください。" },
  { title: "開所の準備のようす", body: "予約の開始など、開所に向けたお知らせをお届けします。" },
];

export default function LinePage() {
  return (
    <article className="relative overflow-hidden bg-cream pb-24 page-top">
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-primary">2027年10月1日 開所予定</p>
          <h1 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">木花のむら診療所の公式LINE</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/75">
            下のボタンから友だち追加できます。お知らせは必要なときだけお届けします。
          </p>
          <LineLink place="line_page" className="mt-6 inline-flex items-center justify-center rounded-full bg-[#06C755] px-8 py-4 text-lg font-bold text-white shadow-card transition-transform hover:scale-[1.03]">
            LINEで友だち追加する
          </LineLink>
          <LineQr caption="パソコンでご覧の方は、スマホのLINEでこのQRコードを読み取ってください" className="mt-6 text-ink/70" />
          <ul className="mt-10 grid gap-4 text-left">
            {BENEFITS.map((b) => (
              <li key={b.title} className="rounded-[1.5rem] bg-surface/90 p-5 shadow-card">
                <h2 className="text-base font-bold text-ink">{b.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-ink/75">{b.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs leading-relaxed text-muted">
            ※ 現在は建設準備中のため、ご予約の受付は開所前に開始いたします。
          </p>
          <div className="mt-8">
            <Link href="/" className="inline-flex items-center gap-1.5 rounded-full bg-surface px-5 py-2.5 text-sm font-bold text-primary-dark shadow-card">
              トップページへ
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
