"use client";

import Link from "next/link";
import { useSite } from "../lib/site";
import LineLink from "./LineLink";

/**
 * スマホ画面下部に常時固定表示する3ボタンのタブバー（LINEリッチメニュー風）。
 * 「所長ブログ」「開所情報を受け取る（LINE）」「職員募集」への導線を、
 * （開所前は、診療の案内よりも「どんなことを書く所長か」を知ってもらうため、左は所長ブログ。2026-11-09 所長指示）
 * どのページを見ていても常に指一本で届く場所に置く。
 */
export default function MobileTabBar() {
  const { t } = useSite();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-3 border-t border-ink/10 bg-surface/95 backdrop-blur-md shadow-[0_-4px_16px_rgba(0,0,0,0.06)] sm:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label={t.blog.eyebrow}
    >
      <Link
        href="/blog"
        className="flex flex-col items-center justify-center gap-1.5 py-3.5 text-ink/80 transition-colors active:bg-accent/60"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 5.5A1.5 1.5 0 015.5 4H11v16H5.5A1.5 1.5 0 014 18.5v-13zM20 5.5A1.5 1.5 0 0018.5 4H13v16h5.5a1.5 1.5 0 001.5-1.5v-13z" strokeLinejoin="round" />
          <path d="M7 8h1.5M7 11h1.5M16 8h1.5M16 11h1.5" strokeLinecap="round" />
        </svg>
        <span className="text-[13px] font-bold leading-none">{t.blog.eyebrow}</span>
      </Link>

      <LineLink
        place="tabbar"
        aria-label="LINE公式アカウントで開所情報を受け取る"
        className="flex flex-col items-center justify-center gap-1.5 bg-line py-3.5 text-white transition-opacity active:opacity-80"
      >
        {/* LINEのページへ移ると一目で分かるよう、吹き出しの中に「LINE」と入れる（2026-12-21 所長指摘） */}
        <svg viewBox="0 0 40 28" className="h-7 w-10" aria-hidden="true">
          <path
            fill="#fff"
            d="M20 1C9.5 1 1 7.4 1 15.2c0 7 6.7 12.8 15.8 13.6.6.1 1.4.4 1.6.9.2.5.1 1.2.1 1.6l-.3 1.5c-.1.5-.4 1.8 1.6 1 2-.8 10.6-6.2 14.4-10.6 2.6-2.9 3.8-5.8 3.8-8.9C38 7.4 30.5 1 20 1Z"
            transform="scale(1 0.8)"
          />
          <text x="19.5" y="16" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#06C755" fontFamily="Arial, Helvetica, sans-serif">LINE</text>
        </svg>
        <span className="text-[13px] font-bold leading-none">{t.headerCta}</span>
      </LineLink>

      <Link
        href="/careers"
        className="flex flex-col items-center justify-center gap-1.5 py-3.5 text-ink/80 transition-colors active:bg-accent/60"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" strokeLinecap="round" />
        </svg>
        <span className="text-[13px] font-bold leading-none">{t.hero.careersBadge}</span>
      </Link>
    </nav>
  );
}
