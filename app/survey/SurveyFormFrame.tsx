"use client";

import { useRef } from "react";

/**
 * Googleフォームの埋め込み。送信すると iframe が読み込み直されるので、
 * 2回目以降の読み込みでフォームの上端まで戻す（下のほうに止まったまま、完了画面が見えないのを防ぐ）。
 * 高さはスマホ幅で全部の問いが iframe の中のスクロールなしで並ぶ大きさ（2026-12-30 実測：問いが増えて320px幅で約6,500px。少し余らせて7,600px）。
 */
export default function SurveyFormFrame({ formUrl }: { formUrl: string }) {
  const loads = useRef(0);
  const wrap = useRef<HTMLDivElement>(null);
  const embedUrl = `${formUrl}&embedded=true`;

  return (
    <section id="survey-form" className="mt-8 scroll-mt-48 sm:scroll-mt-52">
      <h2 className="text-center text-lg font-bold text-ink">アンケート</h2>
      <div ref={wrap} className="mt-3 scroll-mt-48 sm:scroll-mt-52 overflow-hidden rounded-2xl bg-white shadow-card">
        <iframe
          src={embedUrl}
          title="診療時間・曜日アンケート（Googleフォーム）"
          className="block h-[7600px] w-full sm:h-[5600px]"
          onLoad={() => {
            loads.current += 1;
            if (loads.current > 1) wrap.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        >
          読み込んでいます…
        </iframe>
      </div>
      <p className="mt-4 text-center text-sm text-ink/80 [word-break:keep-all]">
        アンケートがうまく表示されないときは、
        <a href={formUrl} className="font-bold text-[#1D6B3A] underline" rel="noopener">
          こちらから開いてください
        </a>
        。
      </p>
    </section>
  );
}
