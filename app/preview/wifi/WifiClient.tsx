"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import Gate, { SubHeader } from "../Gate";

/**
 * 無料Wi-Fiのつなぎ方（見本）。患者さん用Wi-Fiは診療所の敷地内（玄関・駐車場）だけで届く。
 * 患者さん用Wi-Fiから開けるのは、呼び出し状況（mobile.html）と発熱外来の到着受付（fever.html）だけ（2026-11-01 所長と合意）。
 * パスワードのない無料Wi-Fi（2026-12-14 所長）。つなぎ方は「設定のWi-Fiで名前を押すだけ」を基本にし、看板のQRコードは呼び出し状況の1つだけにする（QRが2つあると迷うため）。
 * ルーターが対応していれば、パスワードなしでも通信を暗号化できる方式（Enhanced Open／OWE）にする（2027年9月のルーター選定で確認）。Wi-Fiの名前は仮。
 */
const SSID = "KIBANA-FREE";

const STEPS: { os: string; steps: string[] }[] = [
  { os: "iPhone", steps: ["「設定」を開く", "「Wi-Fi」を押す", `一覧の「${SSID}」を押す`] },
  {
    os: "Android",
    steps: ["「設定」を開く", "「ネットワークとインターネット」または「接続」を押す（機種で名前がちがいます）", `「Wi-Fi」をオンにして、「${SSID}」を押す`],
  },
];

export default function WifiClient() {
  return (
    <Gate>
      <div className="min-h-screen bg-cream pb-12 text-ink">
        <SubHeader title="無料Wi-Fiのつなぎ方" />
        <main className="mx-auto max-w-3xl px-4">
          <div className="mt-5 rounded-2xl border-2 border-[#f0b42e] bg-[#fffbe6] px-4 py-3">
            <p className="text-sm font-bold text-[#8a4b00]">診療所の敷地内（駐車場をふくむ）に入ると使えます</p>
            <p className="mt-1 text-xs leading-relaxed text-ink/70">敷地の外ではつながりません。ご自宅や道路からは、呼び出し状況の画面も開けません。</p>
          </div>

          <section className="mt-6 rounded-[1.75rem] bg-white p-5 shadow-card">
            <p className="text-xs font-bold text-primary">パスワードはいりません</p>
            <h2 className="mt-1 text-lg font-bold text-primary-dark">2つの手順で、呼び出し状況が見られます</h2>
            <ol className="mt-3 space-y-3">
              {[
                `スマホの「設定」→「Wi-Fi」で、「${SSID}」を押す（パスワードを聞かれることはありません）`,
                "玄関や駐車場の看板の「呼び出し状況」のQRコードを、スマホのカメラで読む",
              ].map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{i + 1}</span>
                  <span className="pt-0.5 text-sm leading-relaxed">{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex items-center gap-4 rounded-2xl bg-[#f4f8f5] p-4">
              <div className="grid h-20 w-20 shrink-0 grid-cols-5 grid-rows-5 gap-0.5 rounded-lg bg-white p-1.5" aria-hidden>
                {Array.from({ length: 25 }, (_, i) => (
                  <span key={i} className={[0, 1, 3, 4, 5, 7, 9, 12, 15, 17, 19, 20, 21, 23, 24].includes(i) ? "bg-ink" : ""} />
                ))}
              </div>
              <p className="text-xs leading-relaxed text-ink/70">看板のイメージ（<b className="text-[#b34a1a]">見本のため読めません</b>）<br />① Wi-Fiの名前：<b className="text-ink">{SSID}</b>（仮）<br />② 呼び出し状況のQRコード</p>
            </div>
          </section>

          <section className="mt-6 rounded-[1.75rem] bg-white p-5 shadow-card">
            <h2 className="text-lg font-bold text-primary-dark">Wi-Fiの名前の押し方（くわしく）</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {STEPS.map((s) => (
                <div key={s.os} className="rounded-2xl bg-[#f4f8f5] p-4">
                  <p className="text-sm font-bold text-primary-dark">{s.os}</p>
                  <ol className="mt-2 space-y-2">
                    {s.steps.map((t, i) => (
                      <li key={t} className="flex gap-2 text-sm leading-relaxed">
                        <b className="text-primary">{i + 1}.</b>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-ink/60">分からないときは、受付でお声かけください。お車の方はお電話でもご案内します。</p>
          </section>

          <section className="mt-6 rounded-[1.75rem] border-2 border-primary/30 bg-white p-5 shadow-card">
            <h2 className="text-lg font-bold text-primary-dark">つながったら</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">Wi-Fiにつないだスマホで、次の画面が開けます。</p>
            <div className="mt-4 grid gap-2">
              <a className="flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white">
                <span>呼び出し状況を見る<span className="block text-[11px] font-normal text-white/85">車の中でも順番が分かります</span></span>
                <span aria-hidden>›</span>
              </a>
              <a className="flex items-center justify-between rounded-xl bg-[#f08c2e] px-4 py-3 text-sm font-bold text-white">
                <span>発熱外来の到着受付<span className="block text-[11px] font-normal text-white/90">熱のある方は、車から到着をお知らせください</span></span>
                <span aria-hidden>›</span>
              </a>
            </div>
            <p className="mt-2 text-[11px] text-ink/50">※ 見本では押せません。開所後、敷地内のWi-Fiにつないだときだけ開きます（スマホの通常の回線では開きません）。</p>
            <p className="mt-2 rounded-xl border border-[#f0b42e] bg-[#fffbe6] px-3 py-2 text-xs leading-relaxed text-[#8a4b00]">
              Wi-Fiにつながらないときも、受付の順番はなくなりません。院内の方は受付で、お車の方はお電話でお知らせします。熱のある方は、着いたら車からお電話ください。
            </p>
            <Link href="/preview/phone" className="mt-4 flex items-center justify-between rounded-xl border-2 border-primary/40 px-4 py-3 text-sm font-bold text-primary-dark">
              それぞれの画面の見方（画像つき） <span aria-hidden>›</span>
            </Link>
          </section>

          <section className="mt-6 px-1 text-xs leading-relaxed text-ink/60">
            <h2 className="text-sm font-bold text-ink/70">ご利用にあたって</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>パスワードのない、どなたでも使えるWi-Fiです。ネットバンキングやパスワードの入力など、大切な情報のやりとりは控えてください。</li>
              <li>呼び出し状況の画面には、お名前は出ません（受付でお渡しする番号だけです）。</li>
              <li>動画などの大きな通信は、ほかの方のためにお控えください。</li>
            </ul>
          </section>
        </main>
      </div>
    </Gate>
  );
}
