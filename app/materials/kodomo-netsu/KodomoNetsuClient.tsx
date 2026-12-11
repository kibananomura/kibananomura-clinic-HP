"use client";

import Link from "next/link";
import MedicalWebPageJsonLd from "../../components/MedicalWebPageJsonLd";

const RED = [
  "呼びかけへの反応が弱い、ぐったりして目が合わない",
  "息が苦しそう（肩で息をする、ゼーゼーする、呼吸がとても速い）",
  "水分をほとんど受けつけず、おしっこが半日近く出ていない",
  "けいれんを起こした、顔色や唇の色が悪い",
];
const GREEN = [
  "熱はあるが、水分がとれていて、おしっこも出ている",
  "機嫌はよくないが、あやすと笑う、少し遊べる",
  "熱以外に、鼻水やせきなど、かぜらしい症状がある",
];
const MEMO = ["熱が出た時刻", "いちばん高かった体温", "水分やおしっこの様子", "解熱剤を使った時刻"];

function Arrow({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center py-2 text-sm font-bold text-ink/60" aria-hidden="true">
      <span>▼</span>
      <span>{label}</span>
    </div>
  );
}

export default function KodomoNetsuClient() {
  return (
    <article className="bg-cream pb-20 page-top print:bg-white print:pt-0">
      <MedicalWebPageJsonLd
        name="子どもの発熱・受診の目安フローチャート"
        description="子どもが熱を出したときに、今すぐ受診するか翌日の受診でよいかを確かめるための目安。"
        url="/materials/kodomo-netsu"
        lastReviewed="2026-12-11"
      />
      <div className="container-page">
        <div className="mx-auto max-w-2xl">
          <p className="text-center text-xs font-bold text-primary-dark">実用資料</p>
          <h1 className="mt-1 text-center text-2xl font-bold text-ink">子どもの発熱・受診の目安</h1>
          <p className="mt-3 text-center text-[15px] leading-relaxed text-ink/80">
            受診を決める物差しは<strong>「熱の高さ」ではなく「子どもの様子」</strong>です。上から順にたどってください。
          </p>

          <div className="mt-6 rounded-2xl border-2 border-rose-300 bg-rose-50 p-5">
            <p className="text-sm font-bold text-rose-700">1. まず確かめる</p>
            <p className="mt-1 text-lg font-bold text-ink">生後3か月未満の赤ちゃんで、38℃以上の熱がある</p>
            <p className="mt-2 font-bold text-rose-700">→ はい：時間に関係なく、今すぐ受診を考えてください</p>
          </div>
          <Arrow label="いいえ" />

          <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-5">
            <p className="rounded-xl bg-rose-600 px-4 py-2.5 text-[15px] font-bold leading-relaxed text-white">
              呼びかけに反応しない・呼吸がおかしい・けいれんが止まらない・唇が紫色 → 迷わず119番
            </p>
            <p className="mt-4 text-sm font-bold text-rose-700">2. 次のどれかがある？</p>
            <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink">
              {RED.map((r) => (
                <li key={r} className="flex gap-2"><span aria-hidden="true">□</span>{r}</li>
              ))}
            </ul>
            <p className="mt-3 font-bold text-rose-700">→ ひとつでもある：夜間でも、すぐに救急の受診を考えてください</p>
          </div>
          <Arrow label="どれもない" />

          <div className="rounded-2xl border-2 border-primary/40 bg-accent/60 p-5">
            <p className="text-sm font-bold text-primary-dark">3. こんな様子なら</p>
            <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink">
              {GREEN.map((g) => (
                <li key={g} className="flex gap-2"><span aria-hidden="true">□</span>{g}</li>
              ))}
            </ul>
            <p className="mt-3 font-bold text-primary-dark">→ 翌日、診療時間内の受診でよいことが多いです</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">
              ただし、<strong>熱が4〜5日以上続くとき</strong>は、元気そうでも一度受診してください。様子が変わったら、もう一度2に戻って確かめてください。熱があってもすやすや眠れているなら、起こしてまで解熱剤を飲ませる必要はありません。
            </p>
          </div>

          <div className="mt-5 rounded-2xl bg-surface p-5 shadow-card print:shadow-none print:border print:border-ink/20">
            <p className="text-sm font-bold text-ink">迷ったときは</p>
            <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-ink">
              <li>
                <a href="tel:%238000" className="font-bold text-primary-dark underline">子ども医療電話相談 #8000</a>
                （夜間・休日に、看護師などが電話で相談にのってくれます。受付時間は宮崎県のホームページでご確認ください）
              </li>
              <li>
                日本小児科学会 監修「
                <a href="https://kodomo-qq.jp/" target="_blank" rel="noopener noreferrer" className="font-bold text-primary-dark underline">こどもの救急（ONLINE-QQ）</a>
                」（おおむね6歳までのお子さん向け。症状を選ぶと受診の目安が分かります）
              </li>
            </ul>
          </div>

          <div className="mt-5 rounded-2xl bg-surface p-5 shadow-card print:shadow-none print:border print:border-ink/20">
            <p className="text-sm font-bold text-ink">受診するときにメモしておくと、診察がスムーズです</p>
            <ul className="mt-2 grid gap-1.5 text-[15px] text-ink sm:grid-cols-2">
              {MEMO.map((m) => (
                <li key={m} className="flex gap-2"><span aria-hidden="true">□</span>{m}</li>
              ))}
            </ul>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-muted">
            この資料は一般的な目安です。「いつもと比べて、なんだかおかしい」というご家族の感覚も大切な情報です。木花のむら診療所は2027年10月1日開所予定（開所前）です。いまお困りの方は、かかりつけ医などにご相談ください。
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-full bg-primary px-6 py-3 font-bold text-white shadow-soft"
            >
              印刷する
            </button>
            <Link href="/blog/kodomo-netsu-jushin" className="rounded-full bg-surface px-6 py-3 font-bold text-primary-dark shadow-card">
              くわしい解説（所長ブログ）
            </Link>
            <Link href="/materials" className="rounded-full bg-surface px-6 py-3 font-bold text-primary-dark shadow-card">
              実用資料の一覧へ
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
