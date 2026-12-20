"use client";

import { SURVEY_FORM_URL, trackSurveyClick } from "../lib/survey";

/**
 * 所長ブログの記事の最後に出す、診療時間アンケートの小さな入口（2026-12-17 Muse提案・所長承認）。
 * 記事の読み味を壊さないよう、1行の小さな枠にする。フォームが日本語だけなので、日本語の記事にだけ出す。
 */
export default function BlogSurveyCta({ className = "" }: { className?: string }) {
  return (
    <a
      href={SURVEY_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackSurveyClick("blog_end")}
      className={`flex items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-primary/5 px-5 py-4 text-sm text-ink transition-colors hover:bg-primary/10 ${className}`}
    >
      <span className="min-w-0">
        <span className="block font-bold text-primary-dark [word-break:keep-all]">
          診療時間を決めるアンケートを行っています
        </span>
        <span className="mt-0.5 block text-xs leading-relaxed text-ink/60">
          押すだけ・約1〜2分。お一人1回、ご家族の方もそれぞれお答えいただけます（2027年2月末まで）。
        </span>
      </span>
      <span className="shrink-0 font-bold text-primary-dark" aria-hidden="true">→</span>
    </a>
  );
}
