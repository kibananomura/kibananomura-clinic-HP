"use client";

import Link from "next/link";
import FadeIn from "../components/FadeIn";
import { SoftBlob } from "../components/Decor";
import LineLink from "../components/LineLink";
import ShareButtons from "../components/ShareButtons";
import { useSite } from "../lib/site";
import {
  KANSEN_DISCLAIMER,
  LEAD_NOTE,
  dateLabel,
  hubFaqs,
  issueLabel,
  latestWeek,
  leadLines,
  orderedDiseases,
  pastWeeks,
  updatedOf,
} from "../lib/kansen";
import {
  FaqList,
  KansenBreadcrumbs,
  KansenChart,
  KansenTable,
  LinkList,
  PastWeeks,
  RichBlocks,
  Sources,
  TableNotes,
  VisitGuide,
  type KansenLink,
} from "./KansenParts";

const UI = {
  ja: {
    h1: "宮崎市のインフルエンザ・感染症の流行状況【毎週更新】",
    updated: "更新",
    summary: "今週のまとめ",
    table: "主な感染症の今週の数字",
    tableLead: "宮崎市（宮崎市保健所）と宮崎県全体の、今週の発生状況です。",
    chart: (name: string) => `${name}の推移（直近12週）`,
    otherCharts: "ほかの病気の推移",
    signs: "年代別の注意サイン",
    visit: "受診の目安",
    readMore: "いつでも役に立つ所長ブログ・資料",
    diseases: "病気の解説",
    faq: "よくある質問",
    school: "学校感染症と出席停止期間の基準",
    material: "子どもの発熱、受診の目安（印刷できる資料）",
    fever: "熱のある方の受診のしかた（開所後）",
  },
  en: {
    h1: "Flu and other infections in Miyazaki City: weekly update",
    updated: "Updated",
    summary: "This week at a glance",
    table: "This week's figures for the main infections",
    tableLead: "Figures for Miyazaki City (city public health center) and Miyazaki Prefecture overall.",
    chart: (name: string) => `${name}: the last 12 weeks`,
    otherCharts: "Trends for other illnesses",
    signs: "Warning signs by age group",
    visit: "When to see a doctor",
    readMore: "Helpful posts and materials",
    diseases: "About the illnesses",
    faq: "Frequently asked questions",
    school: "School infectious diseases and days off",
    material: "When to see a doctor for a child's fever (printable)",
    fever: "How to visit with a fever (after opening)",
  },
};

export default function KansenPageClient({
  posts,
  diseasePages,
}: {
  posts: KansenLink[];
  diseasePages: KansenLink[];
}) {
  const { t, lang } = useSite();
  const ui = UI[lang];
  const w = latestWeek();
  const diseases = orderedDiseases(w);
  const top = diseases[0];
  const [l1, l2] = top ? leadLines(top, w, lang) : ["", ""];
  const text = w.text?.[lang] ?? {};
  const pages = diseases.filter((d) => d.page && d.key !== top?.key);

  return (
    <article className="relative overflow-hidden bg-cream pb-24 page-top">
      <SoftBlob className="absolute -right-24 top-32 h-80 w-80 bg-sky/30" />
      <SoftBlob className="absolute -left-16 bottom-12 h-72 w-72 bg-primary/10" />

      <div className="container-page relative">
        <div className="mx-auto max-w-3xl">
          <KansenBreadcrumbs lang={lang} />

          {/* ① 更新日・第◯号と、最初の2行で答える要約（アニメーションなしで即時に描く） */}
          <div>
            <p className="flex flex-wrap items-center gap-2 text-xs font-bold text-primary-dark sm:text-sm">
              <time dateTime={updatedOf(w)} className="rounded-full bg-primary px-3 py-1 text-white">
                {lang === "en" ? `${ui.updated} ${dateLabel(updatedOf(w), lang)}` : `${dateLabel(updatedOf(w), lang)}${ui.updated}`}
              </time>
              <span>{issueLabel(w, lang)}</span>
            </p>
            <h1 className="mt-4 text-2xl font-bold leading-relaxed text-ink [text-wrap:balance] sm:text-3xl">{ui.h1}</h1>
            <p className="mt-4 text-[17px] font-bold leading-relaxed text-ink">{l1}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{l2}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{LEAD_NOTE[lang]}</p>
            <p className="mt-3 text-xs leading-relaxed text-ink/60">{KANSEN_DISCLAIMER[lang]}</p>
          </div>

          {text.summary && (
            <FadeIn delay={0.03} className="mt-6 rounded-[1.75rem] bg-accent/50 p-6 sm:p-7">
              <h2 className="text-base font-bold text-primary-dark">{ui.summary}</h2>
              <div className="mt-2">
                <RichBlocks text={text.summary} />
              </div>
            </FadeIn>
          )}

          {/* ② 主な感染症の表 */}
          <section className="mt-8 rounded-[1.75rem] bg-surface/90 p-5 shadow-card sm:p-7">
            <h2 className="text-lg font-bold text-primary-dark">{ui.table}</h2>
            <p className="mb-3 mt-1 text-sm text-ink/70">{ui.tableLead}</p>
            <KansenTable week={w} diseases={diseases} lang={lang} />
            <TableNotes week={w} lang={lang} />
          </section>

          {/* ③ 推移のグラフ（先頭の病気） */}
          {top && (
            <FadeIn delay={0.05} className="mt-8 rounded-[1.75rem] bg-surface/90 p-5 shadow-card sm:p-7">
              <h2 className="mb-3 text-lg font-bold text-primary-dark">{ui.chart(top[lang].name)}</h2>
              <KansenChart info={top} lang={lang} />
              {text[top.key] && (
                <div className="mt-4">
                  <RichBlocks text={text[top.key]} />
                </div>
              )}
              {top.page && (
                <Link href={`/kansen/${top.page}`} className="mt-4 inline-block text-sm font-bold text-primary-dark underline underline-offset-2">
                  {lang === "en" ? `More on ${top.en.short} in Miyazaki City →` : `宮崎市の${top.ja.short}の流行状況をくわしく見る →`}
                </Link>
              )}
              {pages.length > 0 && (
                <div className="mt-5 border-t border-primary/10 pt-4">
                  <p className="text-sm font-bold text-ink/70">{ui.otherCharts}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {pages.map((d) => (
                      <li key={d.key}>
                        <Link
                          href={`/kansen/${d.page}`}
                          className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-surface px-4 py-2 text-sm font-bold text-primary-dark hover:bg-accent/60"
                        >
                          {d[lang].short}
                          <span aria-hidden="true">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </FadeIn>
          )}

          {/* ④ 年代別の注意サイン */}
          {text.signs && (
            <FadeIn delay={0.06} className="mt-8 rounded-[1.75rem] bg-surface/90 p-6 shadow-card sm:p-7">
              <h2 className="text-lg font-bold text-primary-dark">{ui.signs}</h2>
              <div className="mt-3">
                <RichBlocks text={text.signs} />
              </div>
            </FadeIn>
          )}

          {/* ⑤ 受診の目安と、いつでも役に立つブログ */}
          <FadeIn delay={0.07} className="mt-8 rounded-[1.75rem] bg-surface/90 p-6 shadow-card sm:p-7">
            <h2 className="text-lg font-bold text-primary-dark">{ui.visit}</h2>
            <div className="mt-3">
              <VisitGuide lang={lang} />
            </div>
            <h3 className="mt-6 text-base font-bold text-ink">{ui.readMore}</h3>
            <div className="mt-3">
              <LinkList
                lang={lang}
                links={[
                  ...posts,
                  { href: "/materials/kodomo-netsu", ja: UI.ja.material, en: UI.en.material },
                  { href: "/school-attendance", ja: UI.ja.school, en: UI.en.school },
                  { href: "/first-visit#fever", ja: UI.ja.fever, en: UI.en.fever },
                ]}
              />
            </div>
            {diseasePages.length > 0 && (
              <>
                <h3 className="mt-6 text-base font-bold text-ink">{ui.diseases}</h3>
                <div className="mt-3">
                  <LinkList lang={lang} links={diseasePages} />
                </div>
              </>
            )}
          </FadeIn>

          {/* ⑥ よくある質問 */}
          <section className="mt-8">
            <h2 className="mb-3 text-lg font-bold text-primary-dark">{ui.faq}</h2>
            <FaqList faqs={hubFaqs(w, lang)} />
          </section>

          {/* ⑦ これまでの週 */}
          {top && (
            <div className="mt-8">
              <PastWeeks weeks={pastWeeks()} lang={lang} top={top} />
            </div>
          )}

          {/* ⑧ 出典 */}
          <div className="mt-8">
            <Sources week={w} lang={lang} />
          </div>

          <ShareButtons path="/kansen" title={ui.h1} lang={lang} kind="page" />

          <FadeIn delay={0.1} className="mt-8 rounded-[1.75rem] bg-surface/90 p-7 text-center shadow-card">
            <p className="text-sm font-bold text-primary-dark">
              {lang === "en" ? "Get notified about big changes in infections" : "感染症の大きな変化を、公式LINEでお知らせしています"}
            </p>
            <LineLink
              place="kansen"
              className="mt-4 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3.5 font-bold text-white shadow-soft transition-transform hover:scale-105 hover:bg-primary-dark"
            >
              {t.register.button}
              <span aria-hidden="true">→</span>
            </LineLink>
          </FadeIn>
        </div>
      </div>
    </article>
  );
}
