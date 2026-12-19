"use client";

import Link from "next/link";
import { useSite } from "../lib/site";
import { dateLabel, latestWeek, periodLabel, topLine, updatedOf } from "../lib/kansen";

/**
 * トップの「今週の宮崎市の感染症」への入口（/kansen）。毎週の数字から1行だけ出す。
 * 2026-12-19 所長：宮崎市民の「インフルエンザ流行ってるの？」に答えるページへ、トップから強く案内する。
 */
export default function KansenHomeStrip() {
  const { lang } = useSite();
  const w = latestWeek();
  if (!w) return null;
  const line = topLine(w, lang);
  return (
    <section aria-label={lang === "en" ? "Infections in Miyazaki City this week" : "今週の宮崎市の感染症"} className="bg-cream">
      <div className="container-page py-4">
        <Link
          href="/kansen"
          className="flex items-center gap-3 rounded-2xl border border-primary/20 bg-surface px-4 py-3 shadow-card transition-colors hover:bg-accent/50 sm:px-5"
        >
          <span className="shrink-0 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">
            {lang === "en" ? "Weekly" : "毎週更新"}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold text-ink sm:text-base">
              {lang === "en" ? "Infections in Miyazaki City this week" : "今週の宮崎市の感染症"}
              <span className="block text-xs font-normal text-ink/55 sm:ml-2 sm:inline">
                {lang === "en"
                  ? `(figures for ${periodLabel(w, lang)}; updated ${dateLabel(updatedOf(w), lang, false)})`
                  : `（${periodLabel(w, lang)}の数字・${dateLabel(updatedOf(w), lang, false)}更新）`}
              </span>
            </span>
            <span className="mt-0.5 block text-xs leading-relaxed text-ink/70 sm:text-sm">{line}</span>
          </span>
          <span aria-hidden="true" className="shrink-0 font-bold text-primary">→</span>
        </Link>
      </div>
    </section>
  );
}
