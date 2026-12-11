import type { Metadata } from "next";
import { BRAND } from "../lib/brand";
import AboutPageClient, { type AboutDiseaseGroup } from "./AboutPageClient";
import { DISEASES } from "../lib/diseases-data";
import { DISEASE_GROUPS } from "./about-overview";

export const metadata: Metadata = {
  title: `診療所について（概要・主な病気・開所までの歩み・当診療所の想い） | ${BRAND.ja.titleSuffix}`,
  description:
    "木花のむら診療所（宮崎市熊野、2027年10月1日開所予定）の概要。内科・外科・小児科、CT・胃カメラ、駐車場32台、診察する主な病気と症状、木花に決まるまでの歩み、パーパス「医療を忘れて暮らせる明日」をご紹介します。",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const bySlug = new Map(DISEASES.map((d) => [d.slug, d]));
  const used = new Set<string>();
  const groups: AboutDiseaseGroup[] = DISEASE_GROUPS.map((g) => ({
    ja: g.ja,
    en: g.en,
    items: g.slugs.flatMap((slug) => {
      const d = bySlug.get(slug);
      if (!d) return [];
      used.add(slug);
      return [{ slug, ja: d.title, en: d.en?.title ?? d.title }];
    }),
  }));
  const rest = DISEASES.filter((d) => !used.has(d.slug)).map((d) => ({ slug: d.slug, ja: d.title, en: d.en?.title ?? d.title }));
  if (rest.length) groups.push({ ja: "", en: "", items: rest });
  return <AboutPageClient diseaseGroups={groups} />;
}
