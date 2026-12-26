"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import HeroBackground from "./HeroBackground";
import LineButton from "./LineButton";
import OpeningCountdown from "./OpeningCountdown";
import { useSite } from "../lib/site";
import LineLink from "./LineLink";
import { SURVEY_FORM_URL, isSurveyOpen, trackSurveyClick } from "../lib/survey";

export default function Hero() {
  const { t, lang } = useSite();
  const photoDate = lang === "en" ? "Photo taken December 6, 2026" : "2026年12月6日撮影";
  const [openGuide, setOpenGuide] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 page-top sm:flex sm:min-h-[100svh] sm:items-start"
    >
      {/* PC: 背景いっぱいに地図を敷き、テキストを重ねる */}
      <div className="hidden sm:block">
        <HeroBackground />
        {/* 表紙の写真の撮影日 */}
        <p className="absolute bottom-52 right-6 z-10 rounded-full bg-black/45 px-3 py-1 text-xs text-white">
          {photoDate}
        </p>
      </div>

      <div className="container-page">
        {/* スマホ: 写真の上のすき間に、アンケート（期間限定・締め切り後は出さない）と LINE 登録を横並びで（2026-12-26 所長指示） */}
        <div className="-mt-9 mb-4 flex gap-2 sm:hidden">
          {isSurveyOpen() && (
            <a
              href={SURVEY_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSurveyClick("hero_mobile")}
              className="flex min-w-0 flex-1 flex-col items-center justify-center rounded-2xl bg-primary px-2 py-2 text-center text-white shadow-soft"
            >
              <span className="text-[13px] font-bold leading-tight [word-break:keep-all]">{t.hero.quickSurvey}</span>
              <span className="mt-0.5 text-[11px] leading-tight text-white/90">{t.hero.quickSurveyNote}</span>
            </a>
          )}
          <LineLink
            place="hero_mobile"
            className="flex min-w-0 flex-1 flex-col items-center justify-center rounded-2xl bg-[#06C755] px-2 py-2 text-center text-white shadow-soft"
          >
            <span className="text-[13px] font-bold leading-tight [word-break:keep-all]">{t.hero.quickLine}</span>
            <span className="mt-0.5 text-[11px] leading-tight text-white/90">{t.hero.quickLineNote}</span>
          </LineLink>
        </div>

        {/* スマホ: 写真はバナーとして上に、テキストはその下に配置 */}
        <div className="relative -mx-5 mb-7 h-52 overflow-hidden sm:hidden">
          <Image
            src="/hero-site.jpg"
            alt="木花のむら診療所の開所予定地（宮崎市熊野）"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[55%_68%]"
          />
          <p className="absolute bottom-2 right-3 rounded-full bg-black/45 px-2.5 py-0.5 text-[11px] text-white">
            {photoDate}
          </p>
        </div>

        <div className="max-w-2xl">
          <motion.div
            className="hidden sm:block"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/careers"
              className="inline-flex items-center gap-1.5 rounded-full bg-blossom px-4 py-2 text-[15px] font-bold text-white shadow-card ring-1 ring-blossom/40 transition-all hover:-translate-y-0.5 hover:bg-blossom/90 hover:shadow-soft"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" strokeLinecap="round" />
              </svg>
              {t.hero.careersBadge}
              <span aria-hidden="true">→</span>
            </Link>
          </motion.div>

          <motion.h1
            className="mt-6 text-[22px] font-bold leading-[1.45] text-ink [text-wrap:balance] sm:text-[34px] sm:[word-break:keep-all] lg:text-[42px]"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {t.hero.titleLines.map((line, li) => {
              const isLastLine = li === t.hero.titleLines.length - 1;
              return (
                <span key={li} className="block">
                  {line.map((chunk, ci) => {
                    const isLastChunk = ci === line.length - 1;
                    return (
                      <span
                        key={ci}
                        className={`inline-block ${
                          isLastLine && isLastChunk ? "text-primary" : ""
                        }`}
                      >
                        {chunk}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </motion.h1>

          <motion.p
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-medium text-ink/80 sm:text-lg"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="whitespace-nowrap">{t.hero.subOpen}</span>
            <OpeningCountdown />
          </motion.p>

          <motion.div
            className="mt-8 hidden gap-3 sm:flex sm:flex-wrap"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <LineButton label={t.hero.ctaLine} size="lg" place="hero" />
            <button
              type="button"
              onClick={() => setOpenGuide((v) => !v)}
              aria-expanded={openGuide}
              aria-controls="hero-quick-guide"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-primary/30 bg-white/70 px-7 py-4 text-base font-bold text-primary-dark backdrop-blur transition-colors hover:border-primary hover:bg-white"
            >
              {t.hero.ctaGuide}
              <svg
                viewBox="0 0 24 24"
                className={`h-5 w-5 transition-transform ${openGuide ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </motion.div>

          <AnimatePresence initial={false}>
            {openGuide && (
              <motion.div
                id="hero-quick-guide"
                key="guide"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <dl className="mt-5 grid gap-3 rounded-3xl border border-primary/15 bg-white/80 p-5 backdrop-blur sm:grid-cols-3">
                  {t.hero.guide.map((item) => (
                    <div key={item.title}>
                      <dt className="text-sm font-bold text-primary-dark">
                        {item.title}
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink/75">
                        {item.body}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  <a
                    href="/services"
                    className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {t.hero.guideLink}
                  </a>
                  <Link
                    href="/first-visit"
                    className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {t.hero.firstVisitLink}
                  </Link>
                  <Link
                    href="/faq"
                    className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {t.hero.faqLink}
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.p
            className="mt-7 flex flex-wrap items-center gap-2 text-sm text-ink/80"
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 shadow-sm ring-1 ring-primary/10 backdrop-blur-sm">
              <Dot /> {t.hero.supp1}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 shadow-sm ring-1 ring-primary/10 backdrop-blur-sm">
              <Dot /> {t.hero.supp2}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 shadow-sm ring-1 ring-primary/10 backdrop-blur-sm">
              <Dot /> {t.hero.supp3}
            </span>
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />;
}
