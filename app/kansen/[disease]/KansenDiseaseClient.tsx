"use client";

import Link from "next/link";
import FadeIn from "../../components/FadeIn";
import { SoftBlob } from "../../components/Decor";
import ShareButtons from "../../components/ShareButtons";
import { useSite } from "../../lib/site";
import {
  KANSEN_DISCLAIMER,
  KANSEN_PAGES,
  LEAD_NOTE,
  dateLabel,
  diseaseFaqs,
  getDiseaseInfo,
  getKansenPage,
  issueLabel,
  latestWeek,
  leadLines,
  updatedOf,
} from "../../lib/kansen";
import {
  AreaTable,
  FaqList,
  KansenBreadcrumbs,
  KansenChart,
  KansenTable,
  LinkList,
  RichBlocks,
  Sources,
  TableNotes,
  VisitGuide,
  type KansenLink,
} from "../KansenParts";

export default function KansenDiseaseClient({
  slug,
  posts,
  diseasePages,
}: {
  slug: string;
  posts: KansenLink[];
  diseasePages: KansenLink[];
}) {
  const { lang } = useSite();
  const page = getKansenPage(slug)!;
  const info = getDiseaseInfo(page.disease)!;
  const w = latestWeek();
  const [l1, l2] = leadLines(info, w, lang);
  const p = page[lang];
  const note = w.text?.[lang]?.[info.key];
  const others = KANSEN_PAGES.filter((x) => x.slug !== slug);

  return (
    <article className="relative overflow-hidden bg-cream pb-24 page-top">
      <SoftBlob className="absolute -right-24 top-32 h-80 w-80 bg-sky/30" />
      <SoftBlob className="absolute -left-16 bottom-12 h-72 w-72 bg-primary/10" />

      <div className="container-page relative">
        <div className="mx-auto max-w-3xl">
          <KansenBreadcrumbs lang={lang} current={info[lang].short} />

          {/* 最初の2行で答える（目安のない病気は「少ない」と言い切らず、数字と比べだけを書く） */}
          <div>
            <p className="flex flex-wrap items-center gap-2 text-xs font-bold text-primary-dark sm:text-sm">
              <time dateTime={updatedOf(w)} className="rounded-full bg-primary px-3 py-1 text-white">
                {lang === "en" ? `Updated ${dateLabel(updatedOf(w), lang)}` : `${dateLabel(updatedOf(w), lang)}更新`}
              </time>
              <span>{issueLabel(w, lang)}</span>
            </p>
            <h1 className="mt-4 text-2xl font-bold leading-relaxed text-ink [text-wrap:balance] sm:text-3xl">{p.h1}</h1>
            <p className="mt-4 text-[17px] font-bold leading-relaxed text-ink">{l1}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{l2}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{LEAD_NOTE[lang]}</p>
            <p className="mt-3 text-xs leading-relaxed text-ink/60">{KANSEN_DISCLAIMER[lang]}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              {lang === "en"
                ? `This page shows only the current figures and trend for ${p.aliases} in Miyazaki City.${diseasePages.length > 0 ? " For what the illness is, see the condition page below." : ""}`
                : `このページは、宮崎市の${p.aliases}の「今週の数字と推移」だけをまとめています。${diseasePages.length > 0 ? "どんな病気かは、下の「病気の解説」のページをご覧ください。" : ""}`}
            </p>
          </div>

          <section className="mt-8 rounded-[1.75rem] bg-surface/90 p-5 shadow-card sm:p-7">
            <h2 className="mb-3 text-lg font-bold text-primary-dark">
              {lang === "en" ? "This week's figures" : "今週の数字"}
            </h2>
            <KansenTable week={w} diseases={[info]} lang={lang} pageLinks={false} />
            <TableNotes week={w} lang={lang} />
            {note && (
              <div className="mt-4">
                <RichBlocks text={note} />
              </div>
            )}
          </section>

          <FadeIn delay={0.04} className="mt-8 rounded-[1.75rem] bg-surface/90 p-5 shadow-card sm:p-7">
            <h2 className="mb-3 text-lg font-bold text-primary-dark">
              {lang === "en" ? "The last 12 weeks" : "直近12週の推移"}
            </h2>
            <KansenChart info={info} lang={lang} />
          </FadeIn>

          {w.diseases[info.key]?.areas && (
            <FadeIn delay={0.05} className="mt-8 rounded-[1.75rem] bg-surface/90 p-5 shadow-card sm:p-7">
              <h2 className="mb-3 text-lg font-bold text-primary-dark">
                {lang === "en" ? "By area of the prefecture" : "宮崎県内の地域別"}
              </h2>
              <AreaTable week={w} info={info} lang={lang} />
            </FadeIn>
          )}

          <FadeIn delay={0.06} className="mt-8 rounded-[1.75rem] bg-surface/90 p-6 shadow-card sm:p-7">
            <h2 className="text-lg font-bold text-primary-dark">{lang === "en" ? "When to see a doctor" : "受診の目安"}</h2>
            <div className="mt-3">
              <VisitGuide lang={lang} />
            </div>
            {diseasePages.length > 0 && (
              <>
                <h3 className="mt-6 text-base font-bold text-ink">{lang === "en" ? "About the illness" : "病気の解説"}</h3>
                <div className="mt-3">
                  <LinkList lang={lang} links={diseasePages} />
                </div>
              </>
            )}
            {posts.length > 0 && (
              <>
                <h3 className="mt-6 text-base font-bold text-ink">{lang === "en" ? "Related posts" : "関連する所長ブログ"}</h3>
                <div className="mt-3">
                  <LinkList
                    lang={lang}
                    links={[...posts, { href: "/school-attendance", ja: "学校感染症と出席停止期間の基準", en: "School infectious diseases and days off" }]}
                  />
                </div>
              </>
            )}
          </FadeIn>

          <section className="mt-8">
            <h2 className="mb-3 text-lg font-bold text-primary-dark">{lang === "en" ? "Frequently asked questions" : "よくある質問"}</h2>
            <FaqList faqs={diseaseFaqs(page, w, lang)} />
          </section>

          <div className="mt-8">
            <Sources week={w} lang={lang} />
          </div>

          <div className="mt-8 rounded-[1.75rem] bg-surface/90 p-6 shadow-card sm:p-7">
            <Link href="/kansen" className="block text-base font-bold text-primary-dark underline underline-offset-2">
              {lang === "en" ? "← All infections in Miyazaki City this week" : "← 今週の宮崎市の感染症（全体）を見る"}
            </Link>
            <ul className="mt-3 flex flex-wrap gap-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/kansen/${o.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-surface px-4 py-2 text-sm font-bold text-primary-dark hover:bg-accent/60"
                  >
                    {getDiseaseInfo(o.disease)![lang].short}
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <ShareButtons path={`/kansen/${slug}`} title={p.h1} lang={lang} kind="page" />
        </div>
      </div>
    </article>
  );
}
