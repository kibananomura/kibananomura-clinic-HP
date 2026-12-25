import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRAND } from "../../lib/brand";
import { BASE_URL } from "../../lib/seo";
import { getPost } from "../../lib/blog";
import { getDisease } from "../../lib/diseases-data";
import {
  KANSEN_PAGES,
  KANSEN_PAGE_PUBLISHED,
  diseaseFaqs,
  getDiseaseInfo,
  getKansenPage,
  latestWeek,
  leadLines,
  updatedOf,
} from "../../lib/kansen";
import KansenJsonLd from "../KansenJsonLd";
import KansenDiseaseClient from "./KansenDiseaseClient";
import type { KansenLink } from "../KansenParts";

/** 病気ごとのページに出す所長ブログ（病気の解説はここに重ねない。数字と推移だけのページ） */
const POSTS_BY_PAGE: Record<string, string[]> = {
  influenza: ["flu-vaccine-timing", "influenza-vaccine-mayoi", "kodomo-netsu-jushin", "touen-toukou-itsukara"],
  "covid-19": ["touen-toukou-itsukara", "kodomo-netsu-jushin", "kansen-dousen-bunri"],
  gastroenteritis: ["kodomo-outo-geri-suibun", "fuyu-shokuchudoku"],
  pcf: ["touen-toukou-itsukara", "kodomo-netsu-jushin"],
};

export const dynamicParams = false;

export function generateStaticParams() {
  return KANSEN_PAGES.map((p) => ({ disease: p.slug }));
}

function descriptionOf(slug: string): string {
  const page = getKansenPage(slug)!;
  const info = getDiseaseInfo(page.disease)!;
  const [l1, l2] = leadLines(info, latestWeek(), "ja");
  return `${l1}${l2} ${page.ja.description}`;
}

export async function generateMetadata({ params }: { params: Promise<{ disease: string }> }): Promise<Metadata> {
  const { disease } = await params;
  const page = getKansenPage(disease);
  if (!page) return {};
  const desc = descriptionOf(disease);
  return {
    title: `${page.ja.title} | ${BRAND.ja.titleSuffix}`,
    description: desc,
    alternates: { canonical: `/kansen/${page.slug}` },
    openGraph: {
      title: page.ja.h1,
      description: desc,
      url: `${BASE_URL}/kansen/${page.slug}`,
      type: "article",
      modifiedTime: updatedOf(latestWeek()),
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
  };
}

export default async function KansenDiseasePage({ params }: { params: Promise<{ disease: string }> }) {
  const { disease } = await params;
  const page = getKansenPage(disease);
  if (!page) notFound();
  const info = getDiseaseInfo(page.disease)!;
  const w = latestWeek();
  const posts: KansenLink[] = (POSTS_BY_PAGE[page.slug] ?? []).flatMap((slug) => {
    const p = getPost(slug);
    return p ? [{ href: `/blog/${slug}`, ja: p.ja.title, en: p.en.title }] : [];
  });
  const diseasePages: KansenLink[] = info.diseaseSlugs.flatMap((slug) => {
    const e = getDisease(slug);
    return e ? [{ href: `/diseases/${slug}`, ja: e.title, en: e.en?.title ?? e.title }] : [];
  });
  return (
    <>
      <KansenJsonLd
        name={page.ja.h1}
        description={descriptionOf(page.slug)}
        url={`/kansen/${page.slug}`}
        datePublished={KANSEN_PAGE_PUBLISHED}
        dateModified={updatedOf(w)}
        faqs={diseaseFaqs(page, w, "ja")}
        breadcrumb={[
          { name: "トップ", url: "/" },
          { name: "宮崎市の感染症の流行状況", url: "/kansen" },
          { name: page.ja.h1, url: `/kansen/${page.slug}` },
        ]}
      />
      <KansenDiseaseClient slug={page.slug} posts={posts} diseasePages={diseasePages} />
    </>
  );
}
