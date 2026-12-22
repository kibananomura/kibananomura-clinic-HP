"use client";

import Link from "next/link";
import FadeIn from "../components/FadeIn";
import LineButton from "../components/LineButton";
import SectionHeading from "../components/SectionHeading";
import { SoftBlob, Blossom } from "../components/Decor";
import { useSite } from "../lib/site";
import { ABOUT_OVERVIEW, AREA_ACCESS, AREA_ACCESS_READY, AREA_ACCESS_TEXT } from "./about-overview";
import ResearchmapButton from "../components/ResearchmapButton";
import { jpHeading } from "../lib/jp-break";

export type AboutDiseaseGroup = { ja: string; en: string; items: { slug: string; ja: string; en: string }[] };

/**
 * 当診療所の想い（/about）。Whyから始める：経営理念（芯）→パーパス→ミッション・ビジョン・バリュー→合言葉。
 * 文言は t.mission（職員募集と共通）を使い、患者さん向けの説明だけ t.about に置く。
 * 職員向けのクレド・評価シートは載せない。
 */
export default function AboutPageClient({ diseaseGroups }: { diseaseGroups: AboutDiseaseGroup[] }) {
  const { t, lang } = useSite();
  const o = ABOUT_OVERVIEW[lang === "en" ? "en" : "ja"];
  const m = t.mission;
  const a = t.about;
  const area = AREA_ACCESS_TEXT[lang === "en" ? "en" : "ja"];

  return (
    <section className="section-pad relative overflow-hidden bg-cream page-top">
      <SoftBlob className="absolute -left-24 top-24 h-80 w-80 bg-sky/30" />
      <SoftBlob className="absolute -right-20 bottom-16 h-72 w-72 bg-primary/10" />
      <Blossom className="absolute right-8 top-12 hidden h-9 w-9 opacity-70 sm:block" />

      <div className="container-page relative">
        {/* 診療所の概要（2026-12-07） */}
        <SectionHeading eyebrow={o.eyebrow} title={o.heading} as="h1" />
        <p className="mx-auto mt-6 max-w-2xl text-center text-[15px] leading-relaxed text-ink/75">{o.intro}</p>
        <div className="mx-auto mt-8 max-w-3xl rounded-[1.75rem] bg-surface/90 p-6 shadow-card sm:p-8">
          <h2 className="text-lg font-bold text-ink">{o.factsHeading}</h2>
          <dl className="mt-4 divide-y divide-primary/10 text-[15px]">
            {o.facts.map((f) => (
              <div key={f.label} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="font-bold text-primary-dark">{f.label}</dt>
                <dd className="leading-relaxed text-ink/80">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-ink/65">{o.note}</p>
        </div>

        {/* 公式LINEの案内（基本情報の直下。2026-12-19 所長承認。押し付けない・特典は書かない） */}
        <div className="mx-auto mt-5 flex max-w-3xl flex-col gap-4 rounded-[1.75rem] border-2 border-line/30 bg-[#f1fbf4] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="jp-wrap text-[15px] leading-relaxed text-ink/85">
            {lang === "en"
              ? "Toward our opening on October 1, 2027, we will share updates on our preparations and invitations to our open house on our official LINE."
              : "2027年10月1日の開所に向けて、準備の様子や内覧会のご案内を、公式LINEでお届けします。"}
          </p>
          <LineButton
            label={lang === "en" ? "Add our official LINE" : "公式LINEに登録する"}
            place="about_basic_info"
            utm={{ utm_source: "about", utm_medium: "basic_info" }}
            className="shrink-0 self-start sm:self-auto"
          />
        </div>

        {/* 各地区からの車での所要時間（2026-12-22。分数がすべてそろうまでは出さない＝AREA_ACCESS_READY） */}
        {AREA_ACCESS_READY && (
          <div id="area-access" className="mx-auto mt-12 scroll-mt-28 max-w-3xl rounded-[1.75rem] bg-surface/90 p-6 shadow-card sm:p-8">
            <h2 className="jp-wrap text-lg font-bold text-ink sm:text-xl">{jpHeading(area.heading)}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{area.intro}</p>
            <table className="mt-4 w-full text-left text-[15px]">
              <thead>
                <tr className="border-b border-primary/20 text-sm text-primary-dark">
                  <th scope="col" className="py-2 pr-3 font-bold">{area.colArea}</th>
                  <th scope="col" className="py-2 pr-3 font-bold">{area.colPoint}</th>
                  <th scope="col" className="whitespace-nowrap py-2 text-right font-bold">{area.colTime}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary/10">
                {AREA_ACCESS.map((r) => (
                  <tr key={r.ja}>
                    <th scope="row" className="whitespace-nowrap py-3 pr-3 font-bold text-ink">{lang === "en" ? r.en : r.ja}</th>
                    <td className="py-3 pr-3 text-ink/80">{lang === "en" ? r.pointEn : r.pointJa}</td>
                    <td className="whitespace-nowrap py-3 text-right text-ink/80">{area.minutes(r.minutes as number)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm leading-relaxed text-ink/65">{area.note}</p>
            <p className="mt-2 text-sm">
              <Link href="/#access" className="text-primary-dark underline underline-offset-2">{area.accessLink}</Link>
            </p>
          </div>
        )}

        {/* 所長紹介（2026-12-20 所長承認。資格は site.tsx の director.qualifications と同じ。現在の勤務先名・期限切れの資格は出さない） */}
        <div id="director" className="mx-auto mt-12 scroll-mt-28 max-w-3xl rounded-[1.75rem] bg-surface/90 p-6 shadow-card sm:p-8">
          <h2 className="text-lg font-bold text-ink sm:text-xl">{lang === "en" ? "About the director" : "所長紹介"}</h2>
          <p className="mt-3 text-[15px] font-bold text-ink">
            {lang === "en" ? t.director.name : <>所長{"　"}野村 信介<span className="ml-2 text-sm font-normal text-ink/60">（のむら しんすけ）</span></>}
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {t.director.qualifications.map((q) => (
              <li key={q} className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-primary-dark">{q}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-bold text-primary-dark">{lang === "en" ? "Past positions" : "これまでの主な経歴"}</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/80">
            {(lang === "en"
              ? [
                  "2008: Graduated from the National Defense Medical College",
                  "Chief of Surgery, JSDF Kumamoto Hospital",
                  "Assistant Professor, University of Miyazaki",
                  "Chief Surgeon, Miyazaki Prefectural Nichinan Hospital",
                ]
              : [
                  "2008年 防衛医科大学校を卒業",
                  "自衛隊熊本病院 外科部長",
                  "宮崎大学 助教",
                  "県立日南病院 外科医長",
                ]
            ).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link href="/director" className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-bold text-white shadow-soft transition-transform hover:scale-105">
              {lang === "en" ? "Full profile and greeting" : "くわしい経歴とあいさつ"}
              <span aria-hidden="true">→</span>
            </Link>
            <ResearchmapButton />
          </div>
        </div>

        {/* 主な病気と症状（病気の解説ページを自動で並べる） */}
        <div className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-lg font-bold text-ink sm:text-xl">{o.diseasesHeading}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{o.diseasesIntro}</p>
          <div className="mt-5 space-y-5">
            {diseaseGroups.map((g, i) => (
              <div key={i}>
                <h3 className="text-sm font-bold text-primary-dark">{(lang === "en" ? g.en : g.ja) || o.otherGroup}</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {g.items.map((d) => (
                    <li key={d.slug}>
                      <Link href={`/diseases/${d.slug}`} className="inline-block rounded-full border border-primary/30 bg-surface px-3 py-1.5 text-sm text-ink/85 transition-colors hover:bg-primary/10">
                        {lang === "en" ? d.en : d.ja}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/symptoms" className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-soft">{o.symptomsLink}</Link>
            <Link href="/diseases" className="rounded-full border border-primary/40 bg-surface px-5 py-2.5 text-sm font-bold text-primary-dark">{o.diseasesLink}</Link>
          </div>
        </div>

        {/* 開所までの歩み */}
        <div className="mx-auto mt-12 max-w-2xl">
          <h2 id="story" className="text-lg font-bold text-ink sm:text-xl">{o.historyHeading}</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-[1.9] text-ink/80">
            {o.history.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
            {o.historyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-primary-dark underline underline-offset-2">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <FadeIn>
          <div className="mt-16" />
          <SectionHeading eyebrow={a.eyebrow} title={a.heading} as="h2" />
        </FadeIn>
        <FadeIn delay={0.05}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-[15px] leading-relaxed text-ink/75">{a.intro}</p>
        </FadeIn>

        {/* パーパスと、その芯の経営理念 */}
        <FadeIn delay={0.08}>
          <div className="mx-auto mt-12 max-w-3xl rounded-[1.75rem] bg-surface/90 p-7 text-center shadow-card sm:p-10">
            <p className="text-xs font-bold tracking-wide text-primary-dark">{m.purposeLabel}</p>
            <p className="mt-3 text-2xl font-bold leading-snug text-ink sm:text-3xl">{m.purpose}</p>
            <div className="mx-auto mt-6 h-px w-16 bg-primary/30" />
            <p className="mt-6 text-xs text-ink/60">{m.philosophyLabel}</p>
            <p className="mt-2 text-base font-bold leading-relaxed text-ink/85 [text-wrap:balance]">{m.philosophy}</p>
          </div>
        </FadeIn>

        {/* なぜ（パーパスの意味） */}
        <FadeIn delay={0.1}>
          <div className="mx-auto mt-12 max-w-2xl">
            <h2 id="philosophy" className="text-lg font-bold text-ink sm:text-xl">{a.whyHeading}</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-[1.9] text-ink/80">
              {a.whyBody.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* ミッション・ビジョン・バリュー */}
        <FadeIn delay={0.12}>
          <h2 className="mx-auto mt-14 max-w-5xl text-center text-lg font-bold text-ink sm:text-xl">{a.layersHeading}</h2>
        </FadeIn>
        <div className="mx-auto mt-6 grid max-w-5xl gap-5 lg:grid-cols-3">
          {m.cards.map((card, i) => (
            <FadeIn key={card.title} delay={0.14 + i * 0.05} as="article">
              <div className="h-full rounded-3xl bg-surface/90 p-6 shadow-card">
                <h3 className="text-base font-bold text-primary-dark">{card.title}</h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink/80">{card.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* 合言葉 */}
        <FadeIn delay={0.2}>
          <div className="mx-auto mt-10 max-w-3xl rounded-[1.75rem] bg-accent/50 p-6 text-center sm:p-8">
            <p className="text-xs font-bold tracking-wide text-primary-dark">{m.mottoLabel}</p>
            <p className="mt-2 text-lg font-bold leading-snug text-ink sm:text-xl">{m.motto}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">{m.mottoNote}</p>
          </div>
        </FadeIn>

        {/* あわせて読む */}
        <FadeIn delay={0.22}>
          <div className="mx-auto mt-12 max-w-3xl text-center">
            <p className="text-sm font-bold text-ink/70">{a.linksHeading}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link href="/director" className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-soft transition-transform hover:scale-105">
                {a.directorLink}
              </Link>
              <Link href="/blog" className="rounded-full border border-primary/40 bg-surface px-5 py-2.5 text-sm font-bold text-primary-dark transition-transform hover:scale-105">
                {a.blogLink}
              </Link>
              <Link href="/careers" className="rounded-full border border-primary/40 bg-surface px-5 py-2.5 text-sm font-bold text-primary-dark transition-transform hover:scale-105">
                {a.careersLink}
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
