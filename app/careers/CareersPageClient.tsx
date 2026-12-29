"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import FadeIn from "../components/FadeIn";
import SectionHeading from "../components/SectionHeading";
import { SoftBlob, Blossom } from "../components/Decor";
import LineLink from "../components/LineLink";
import { useSite } from "../lib/site";
import JobPostingJsonLd from "../components/JobPostingJsonLd";
import {
  CAREERS_PAGE,
  CAREER_POSITIONS,
  OBSERVER_PROGRAM,
  WORK_HIGHLIGHTS,
  SALARY_MODELS,
  WORK_PATTERNS,
  COMMON_EMPLOYMENT_TERMS,
} from "../lib/careers";

const MISSION_ICONS = ["👀", "👂", "🌱", "🤝"];
const MISSION_ICON_BG = ["bg-sky/50", "bg-blossom/30", "bg-sun/40", "bg-primary/15"];

const POSITION_ICONS: Record<string, ReactNode> = {
  physician: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 4v16M8 8h8M6 20h12" strokeLinecap="round" />
      <circle cx="12" cy="7" r="3" />
    </svg>
  ),
  nurse: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 4a3 3 0 100 6 3 3 0 000-6zM5 20v-1a7 7 0 0114 0v1" strokeLinecap="round" />
      <path d="M12 10v4M10 12h4" strokeLinecap="round" />
    </svg>
  ),
  admin: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 7h8M8 11h8M8 15h5" strokeLinecap="round" />
    </svg>
  ),
  radiologicTechnologist: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4v16M4 12h16" strokeLinecap="round" />
    </svg>
  ),
  medicalTechnologist: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M9 3h6M10 3v6l-5 9a2 2 0 001.7 3h10.6a2 2 0 001.7-3l-5-9V3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  communityLiaison: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="7" cy="8" r="3" />
      <circle cx="17" cy="8" r="3" />
      <path d="M2 20c0-3 2.5-5 5-5s5 2 5 5M12 20c0-3 2.5-5 5-5s5 2 5 5" strokeLinecap="round" />
    </svg>
  ),
  dietitian: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M6 3v8a3 3 0 003 3v7M6 3v6M9 3v6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 3c-2 0-3 2-3 5s1 4 3 4v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

/** 8:00〜19:30 の1日の帯。勤務・昼休み・勤務なしを色で分ける */
const BAR_START = 8;
const BAR_END = 19.5;
const BAR_TICKS = [8, 12.5, 15, 18.5];
function fmt(h: number) {
  return `${Math.floor(h)}:${h % 1 ? "30" : "00"}`;
}
function DayBar({
  segments,
  legend,
}: {
  segments: readonly (readonly [number, number, string])[];
  legend: { work: string; rest: string; off: string };
}) {
  const span = BAR_END - BAR_START;
  const label = segments
    .map(([a, b, k]) => `${fmt(a)}〜${fmt(b)} ${k === "rest" ? legend.rest : legend.work}`)
    .join("、");
  return (
    <div className="mt-4" role="img" aria-label={label}>
      <div className="relative h-5 overflow-hidden rounded-full bg-ink/10">
        {segments.map(([a, b, k]) => (
          <span
            key={`${a}-${b}`}
            className={`absolute inset-y-0 ${k === "rest" ? "bg-sun/60" : "bg-primary/80"}`}
            style={{ left: `${((a - BAR_START) / span) * 100}%`, width: `${((b - a) / span) * 100}%` }}
          />
        ))}
      </div>
      <div className="relative mt-1 h-4 text-[10px] text-ink/50" aria-hidden="true">
        {BAR_TICKS.map((t) => (
          <span
            key={t}
            className={`absolute ${t === BAR_START ? "" : "-translate-x-1/2"}`}
            style={{ left: `${((t - BAR_START) / span) * 100}%` }}
          >
            {fmt(t)}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function CareersPageClient() {
  const { lang, t } = useSite();
  const copy = CAREERS_PAGE[lang];
  const observer = OBSERVER_PROGRAM[lang];
  const workHighlights = WORK_HIGHLIGHTS[lang];
  const salaryModels = SALARY_MODELS[lang];
  const workPatterns = WORK_PATTERNS[lang];
  const employmentTerms = COMMON_EMPLOYMENT_TERMS[lang];

  return (
    <section className="section-pad relative overflow-hidden bg-accent/40 page-top">
      <JobPostingJsonLd />
      <SoftBlob className="absolute -left-24 top-24 h-80 w-80 bg-sky/30" />
      <SoftBlob className="absolute -right-20 bottom-16 h-72 w-72 bg-primary/10" />
      <Blossom className="absolute right-8 top-12 hidden h-9 w-9 opacity-70 sm:block" />

      <div className="container-page relative">
        <FadeIn>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.heading} as="h1" />
        </FadeIn>

        <FadeIn delay={0.05}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-[15px] leading-relaxed text-ink/75">
            {copy.intro}
          </p>
        </FadeIn>

        {/* 募集の出し方（2026-12-29 所長決定。冒頭近くに小さく） */}
        <p className="mx-auto mt-3 max-w-2xl text-center text-[13px] leading-relaxed text-ink/60">
          {copy.recruitNote}
        </p>

        <FadeIn delay={0.06}>
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <p className="eyebrow">{t.mission.eyebrow}</p>
            <p className="mt-4 text-xs font-bold tracking-wide text-primary-dark">{t.mission.purposeLabel}</p>
            <p className="mt-2 text-xl font-bold leading-snug text-ink sm:text-2xl">{t.mission.purpose}</p>
            <p className="mt-4 text-xs text-ink/60">{t.mission.philosophyLabel}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink/75">{t.mission.philosophy}</p>
          </div>
        </FadeIn>

        <div className="mx-auto mt-8 grid max-w-5xl gap-5 lg:grid-cols-3">
          {t.mission.cards.map((card, i) => (
            <FadeIn key={card.title} delay={0.08 + i * 0.06} as="article">
              <div className="group relative h-full overflow-hidden rounded-3xl border border-white bg-surface/90 p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft">
                <div
                  className={`absolute -right-6 -top-6 h-20 w-20 blob-2 ${MISSION_ICON_BG[i]} opacity-60 transition-transform group-hover:scale-110`}
                  aria-hidden="true"
                />
                <div
                  className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${MISSION_ICON_BG[i]} text-xl shadow-sm`}
                  aria-hidden="true"
                >
                  {MISSION_ICONS[i]}
                </div>
                <h3 className="relative mt-4 text-base font-bold text-ink">
                  {card.title}
                </h3>
                <p className="relative mt-2 whitespace-pre-line text-sm leading-relaxed text-ink/75">
                  {card.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.055}>
          <div className="mx-auto mt-10 max-w-5xl">
            <h2 className="text-center text-lg font-bold text-ink">
              {workHighlights.heading}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {workHighlights.items.map((item, i) => (
                <div
                  key={item.title}
                  className={`rounded-3xl border border-white bg-surface/90 p-5 shadow-card ${
                    i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-xl"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-primary-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.12}>
          <h2 className="mx-auto mt-12 max-w-3xl text-center text-lg font-bold text-ink">
            {copy.positionsHeading}
          </h2>
        </FadeIn>

        <div className="mx-auto mt-8 max-w-3xl space-y-6">
          {CAREER_POSITIONS.filter((position) => !position.hidden).map((position, i) => {
            const c = lang === "en" ? position.en : position.ja;
            return (
              <FadeIn key={position.id} delay={0.12 + i * 0.05}>
                <article className="rounded-3xl bg-surface/90 p-6 shadow-card sm:p-8">
                  <div className="flex flex-wrap items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary-dark">
                      {POSITION_ICONS[position.id]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold text-ink">{c.title}</h3>
                      <p className="mt-1 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary-dark">
                        {c.badge}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink/75">
                        {c.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <h4 className="text-sm font-bold text-primary-dark">
                        {copy.dutiesLabel}
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink/80">
                        {c.duties.map((line) => (
                          <li key={line} className="flex gap-2">
                            <span className="text-primary" aria-hidden="true">
                              ·
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-primary-dark">
                        {copy.requirementsLabel}
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink/80">
                        {c.requirements.map((line) => (
                          <li key={line} className="flex gap-2">
                            <span className="text-primary" aria-hidden="true">
                              ·
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {c.welcomeSkills && (
                    <div className="mt-6 rounded-2xl bg-accent/40 p-4 sm:p-5">
                      <h4 className="text-sm font-bold text-primary-dark">{c.welcomeSkills.label}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink/80">{c.welcomeSkills.intro}</p>
                      <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink/80">
                        {c.welcomeSkills.items.map((line) => (
                          <li key={line} className="flex gap-2">
                            <span className="text-primary" aria-hidden="true">
                              ✓
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-xs leading-relaxed text-ink/70">{c.welcomeSkills.note}</p>
                    </div>
                  )}

                  {c.conditions && c.conditions.length > 0 && (
                    <div className="mt-6 border-t border-ink/8 pt-5">
                      <h4 className="text-sm font-bold text-primary-dark">
                        {copy.conditionsLabel}
                      </h4>
                      <dl className="mt-2 divide-y divide-ink/8">
                        {c.conditions.map((item) => (
                          <div
                            key={item.label}
                            className="grid gap-1 py-2.5 sm:grid-cols-[7rem_1fr] sm:gap-4"
                          >
                            <dt className="text-xs font-bold text-ink/55">{item.label}</dt>
                            <dd className="text-sm leading-relaxed text-ink/80">{item.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  {c.note && (
                    <p className="mt-4 text-xs leading-relaxed text-ink/55">
                      {c.note}
                    </p>
                  )}
                </article>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.18}>
          <div className="mx-auto mt-10 max-w-5xl">
            <h2 className="text-center text-lg font-bold text-ink">{workPatterns.heading}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-ink/70">
              {workPatterns.intro}
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {workPatterns.items.map((item) => (
                <div key={item.title} className="rounded-3xl border border-white bg-surface/90 p-5 shadow-card">
                  <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-xs text-ink/55">{item.days}</p>
                  <DayBar segments={item.segments} legend={workPatterns.legend} />
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-ink/75">
                    {item.points.map((line) => (
                      <li key={line} className="flex gap-2">
                        <span className="text-primary" aria-hidden="true">·</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-ink/60">
              <span className="flex items-center gap-1.5"><span className="h-3 w-5 rounded-sm bg-primary/80" aria-hidden="true" />{workPatterns.legend.work}</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-5 rounded-sm bg-sun/60" aria-hidden="true" />{workPatterns.legend.rest}</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-5 rounded-sm bg-ink/10" aria-hidden="true" />{workPatterns.legend.off}</span>
            </div>
            <ul className="mx-auto mt-4 max-w-3xl space-y-1 text-xs leading-relaxed text-ink/60">
              {workPatterns.notes.map((n) => (
                <li key={n}>※ {n}</li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mx-auto mt-10 max-w-5xl">
            <h2 className="text-center text-lg font-bold text-ink">
              {salaryModels.heading}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {salaryModels.items.map((model) => (
                <div
                  key={model.title}
                  className="rounded-3xl border border-white bg-surface/90 p-5 shadow-card"
                >
                  <h3 className="text-sm font-bold text-ink">{model.title}</h3>
                  <p className="mt-1 text-xs text-ink/55">{model.subtitle}</p>
                  <p className="mt-3 text-base font-bold leading-snug text-primary-dark">
                    {model.amount}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink/60">{model.note}</p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-4 max-w-3xl text-center text-xs leading-relaxed text-ink/50">
              {salaryModels.disclaimer}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.09}>
          <div className="mx-auto mt-6 max-w-3xl rounded-3xl bg-surface/90 p-6 shadow-card sm:p-8">
            <h2 className="text-base font-bold text-primary-dark sm:text-lg">
              {employmentTerms.heading}
            </h2>
            <p className="mt-1.5 text-xs text-ink/55">{employmentTerms.note}</p>
            <dl className="mt-4 divide-y divide-ink/8">
              {employmentTerms.items.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr] sm:gap-4"
                >
                  <dt className="text-sm font-bold text-ink/60">{item.label}</dt>
                  <dd className="text-sm leading-relaxed text-ink/85">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl bg-surface/90 p-6 shadow-card sm:p-8">
            <h2 className="text-base font-bold text-primary-dark sm:text-lg">
              {copy.overviewHeading}
            </h2>
            <dl className="mt-4 divide-y divide-ink/8">
              {copy.overviewItems.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr] sm:gap-4"
                >
                  <dt className="text-sm font-bold text-ink/60">{item.label}</dt>
                  <dd className="text-sm leading-relaxed text-ink/85">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>

        <FadeIn delay={0.11}>
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl bg-surface/90 p-6 shadow-card sm:p-8">
            <h2 className="text-base font-bold text-primary-dark sm:text-lg">
              {copy.directorMessageLabel}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/80">
              {copy.directorMessageBody.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-4 text-right text-sm font-bold text-ink/70">
              {copy.directorMessageName}
            </p>
            <Link
              href={copy.blogPick.href}
              className="mt-3 block text-right text-sm font-bold text-primary-dark underline underline-offset-2 hover:text-primary"
            >
              {copy.directorMessageMore}
            </Link>
          </div>
        </FadeIn>

        {/* 所長メッセージに続けて、所長の覚悟を書いたブログへの案内を置く */}
        <FadeIn delay={0.052}>
          <Link
            href={copy.blogPick.href}
            className="group mx-auto mt-8 block max-w-2xl rounded-3xl border-2 border-primary/25 bg-surface/95 p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-soft sm:p-7"
          >
            <p className="text-xs font-bold text-primary">{copy.blogPick.label}</p>
            <p className="mt-2 text-base font-bold leading-snug text-ink sm:text-lg">{copy.blogPick.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{copy.blogPick.body}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-bold text-white transition-colors group-hover:bg-primary-dark">
              {copy.blogPick.cta}
              <span aria-hidden="true">→</span>
            </span>
          </Link>
        </FadeIn>

        <FadeIn delay={0.115}>
          <div className="mx-auto mt-10 max-w-3xl">
            <h2 className="text-center text-lg font-bold text-ink">
              {copy.valuesHeading}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {copy.values.map((v) => (
                <div
                  key={v.title}
                  className="rounded-3xl border border-white bg-surface/90 p-5 shadow-card"
                >
                  <h3 className="text-sm font-bold text-primary-dark">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.118}>
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-primary/15 bg-primary/5 p-6 sm:p-8">
            <h2 className="text-base font-bold text-primary-dark sm:text-lg">
              {copy.idealHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">{copy.idealIntro}</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/80">
              {copy.idealItems.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-primary" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-primary/15 pt-5">
              <h3 className="text-sm font-bold text-primary-dark">
                {copy.snsNoticeLabel}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {copy.snsNoticeBody}
              </p>
            </div>
          </div>
        </FadeIn>

        {/* 理念に共感した方への、早めの応募の呼びかけ */}
        <FadeIn delay={0.054}>
          <div className="mx-auto mt-6 max-w-2xl rounded-3xl bg-accent/70 p-6 shadow-card sm:p-7">
            <p className="text-xs font-bold text-primary">{copy.earlyCall.label}</p>
            <p className="mt-2 text-base font-bold leading-snug text-ink sm:text-lg">{copy.earlyCall.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">{copy.earlyCall.body}</p>
            <p className="mt-4 text-sm font-bold text-primary-dark">{copy.earlyCall.wantedLabel}</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink/80">
              {copy.earlyCall.wanted.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <div className="mt-5 rounded-2xl bg-surface/90 p-4">
              <p className="text-xs font-bold text-ink/60">{copy.earlyCall.emailLabel}</p>
              <a
                href={`mailto:${copy.earlyCall.email}?subject=${encodeURIComponent(lang === "en" ? "Recruitment" : "採用について")}`}
                className="mt-1 inline-block break-all text-base font-bold text-primary-dark underline underline-offset-2"
              >
                {copy.earlyCall.email}
              </a>
              <p className="mt-2 text-xs leading-relaxed text-ink/60">{copy.earlyCall.emailNote}</p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.24}>
          <div id="observer" className="scroll-mt-44 mx-auto mt-14 max-w-3xl rounded-3xl border-2 border-dashed border-sun/60 bg-sun/10 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-dark">
              {observer.eyebrow}
            </p>
            <h2 className="mt-2 text-lg font-bold text-ink sm:text-xl">
              {observer.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/80">
              {observer.intro}
            </p>

            <h3 className="mt-6 text-sm font-bold text-primary-dark">
              {observer.whatYouSeeHeading}
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/80">
              {observer.whatYouSee.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="text-primary" aria-hidden="true">
                    ·
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 text-sm font-bold text-primary-dark">
              {observer.formatHeading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">
              {observer.formatBody}
            </p>

            <p className="mt-6 text-xs leading-relaxed text-ink/55">
              {observer.disclaimer}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.26}>
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl bg-surface/90 p-7 text-center shadow-card sm:p-10">
            <h2 id="apply" className="text-lg font-bold text-ink">{copy.applyHeading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">
              {copy.applyBody}
            </p>
            <LineLink className="mt-6 inline-flex items-center gap-2 rounded-full bg-line px-7 py-3.5 text-sm font-bold text-white shadow-soft transition-transform hover:scale-105">
              {copy.applyLineButton}
              <span aria-hidden="true">→</span>
            </LineLink>
            <p className="mt-3 text-xs text-ink/55">{copy.applyLineNote}</p>
            <p className="mt-6 text-xs leading-relaxed text-ink/50">
              {copy.applyDisclaimer}
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-surface px-5 py-2.5 text-sm font-bold text-primary-dark shadow-card transition-transform hover:scale-105"
          >
            <span aria-hidden="true">←</span>
            {t.common.backHome}
          </Link>
        </div>
      </div>
    </section>
  );
}
