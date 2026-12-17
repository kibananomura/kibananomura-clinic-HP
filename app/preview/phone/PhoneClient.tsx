"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import Gate, { SubHeader } from "../Gate";

/**
 * 院内サイネージのスマホ画面の説明（見本）。画像は Clinic_signage の mobile.html・fever.html を見本のデータで撮ったもの（2026-12-14）。
 * どちらも診療所の敷地内のWi-Fiにつないだときだけ開ける。順番はLINEで知らせず、この画面で確かめてもらう（2026-12-13 所長）。
 */
const SECTIONS: { tag: string; title: string; img: string; alt: string; hot?: boolean; steps: string[]; note?: string }[] = [
  {
    tag: "院内で待つ方・車の中で待つ方",
    title: "呼び出し状況（順番が分かる画面）",
    img: "/preview/signage-call.jpg",
    alt: "呼び出し状況の画面。あなたの番号を入れる欄と、第1〜第4診察室の次の方の番号、お会計の準備ができた番号が並んでいる",
    steps: [
      "受付でお渡しした番号を「あなたの番号」に入れて「登録」",
      "「あと○組」「次の方です」が出ます。呼ばれたときは画面が黄色になります（対応するスマホは振動も）",
      "診察室の色の枠に、次に呼ぶ番号が出ます。お会計の準備ができた番号は、下の赤い枠に出ます",
    ],
    note: "ご家族で番号が2つ以上あるときは、スペースで区切って入れてください（例：12 13）",
  },
  {
    tag: "受付で「車でお待ちください」と言われた方",
    title: "駐車場所を薬局に知らせる",
    img: "/preview/signage-pharmacy.jpg",
    alt: "駐車場所を薬局に知らせる欄。受付番号と駐車番号を選び、薬局に知らせるボタンを押す",
    steps: [
      "呼び出し状況の画面のいちばん下にあります",
      "受付番号と、駐車番号（地面に書いてある番号）を選んで「薬局に知らせる」",
      "お薬の準備ができると、画面に「お薬の準備ができました」と出ます。薬剤師がお車まで伺いますので、お車は動かさずにそのままお待ちください",
    ],
  },
  {
    tag: "熱のある方",
    title: "発熱外来の到着受付",
    img: "/preview/signage-fever.jpg",
    alt: "発熱外来の到着受付の画面。駐車番号、お車のナンバー4桁、受診される方の人数を選び、到着を知らせるボタンを押す",
    hot: true,
    steps: [
      "来所の前に、Web問診で熱があることをお知らせください",
      "地面に「発熱1〜4」と書かれた区画に、頭から入れて駐車してください",
      "無料Wi-Fiにつないで、ホームページの「発熱外来の到着受付」を押す（公式LINEで「発熱到着」と送っても、この画面が届きます）",
      "駐車番号・お車のナンバー（4桁）・受診される方の人数を選んで「到着を知らせる」",
      "診察の準備が整うと、画面に「待機室にお入りください」と出ます。それまで車の中でお待ちください",
    ],
    note: "お会計のあとは、画面の案内にしたがって一般の駐車場へ移り、駐車番号を送ってください",
  },
];

export default function PhoneClient() {
  return (
    <Gate>
      <div className="min-h-screen bg-cream pb-12 text-ink">
        <SubHeader title="スマホで見る院内の画面" />
        <main className="mx-auto max-w-3xl px-4">
          <div className="mt-5 rounded-2xl border-2 border-[#f0b42e] bg-[#fffbe6] px-4 py-3">
            <p className="text-sm font-bold text-[#8a4b00]">診療所の敷地内（駐車場をふくむ）で、無料Wi-Fiにつなぐと使えます</p>
            <p className="mt-1 text-xs leading-relaxed text-ink/70">
              まだつないでいない方は <Link href="/preview/wifi" className="font-bold text-primary underline">Wi-Fiのつなぎ方</Link> をご覧ください。画面にお名前は出ません。
            </p>
          </div>

          {SECTIONS.map((s, i) => (
            <section key={s.title} className="mt-6 rounded-[1.75rem] bg-white p-5 shadow-card">
              <p className={`text-xs font-bold ${s.hot ? "text-[#c8611a]" : "text-primary"}`}>{s.tag}</p>
              <h2 className="mt-1 text-lg font-bold text-primary-dark">
                {i + 1}. {s.title}
              </h2>
              <div className="mt-4 grid gap-5 sm:grid-cols-[220px_1fr]">
                <img src={s.img} alt={s.alt} className="mx-auto w-56 rounded-2xl border border-ink/10 shadow-soft sm:w-full" />
                <div>
                  <ol className="space-y-3">
                    {s.steps.map((t, j) => (
                      <li key={t} className="flex gap-3">
                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${s.hot ? "bg-[#f08c2e]" : "bg-primary"}`}>{j + 1}</span>
                        <span className="pt-0.5 text-sm leading-relaxed">{t}</span>
                      </li>
                    ))}
                  </ol>
                  {s.note && <p className="mt-3 rounded-xl bg-[#f4f8f5] px-3 py-2 text-xs leading-relaxed text-ink/70">{s.note}</p>}
                </div>
              </div>
            </section>
          ))}

          <p className="mt-6 text-center text-xs text-ink/50">画面は見本です。番号や表示は開所までに変わることがあります。</p>
        </main>
      </div>
    </Gate>
  );
}
