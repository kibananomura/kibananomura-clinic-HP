import type { Metadata } from "next";
import { BRAND } from "../lib/brand";
import { BASE_URL } from "../lib/seo";
import { getPost } from "../lib/blog";
import { getDisease } from "../lib/diseases-data";
import { KANSEN_PAGE_PUBLISHED, hubFaqs, latestWeek, leadLines, orderedDiseases, updatedOf } from "../lib/kansen";
import KansenJsonLd from "./KansenJsonLd";
import KansenPageClient from "./KansenPageClient";
import type { KansenLink } from "./KansenParts";

/** いつでも役に立つ所長ブログ（受診の目安・おう吐と下痢・冬の食中毒など） */
const HUB_POSTS = [
  "kodomo-netsu-jushin",
  "kodomo-outo-geri-suibun",
  "fuyu-shokuchudoku",
  "flu-vaccine-timing",
  "touen-toukou-itsukara",
  "kansen-dousen-bunri",
];

const TITLE = "宮崎市のインフルエンザ・感染症の流行状況【毎週更新】";

function description(): string {
  const w = latestWeek();
  const top = orderedDiseases(w)[0];
  const [l1] = top ? leadLines(top, w, "ja") : [""];
  return `${l1} 新型コロナ・感染性胃腸炎（ノロウイルスなど）・RSウイルス・溶連菌も、宮崎県感染症週報の数字で、前の週との比べと推移のグラフを毎週まとめています。`;
}

export function generateMetadata(): Metadata {
  const desc = description();
  return {
    title: `${TITLE} | ${BRAND.ja.titleSuffix}`,
    description: desc,
    alternates: { canonical: "/kansen" },
    openGraph: {
      title: TITLE,
      description: desc,
      url: `${BASE_URL}/kansen`,
      type: "article",
      modifiedTime: updatedOf(latestWeek()),
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
  };
}

export default function KansenPage() {
  const w = latestWeek();
  const posts: KansenLink[] = HUB_POSTS.flatMap((slug) => {
    const p = getPost(slug);
    return p ? [{ href: `/blog/${slug}`, ja: p.ja.title, en: p.en.title }] : [];
  });
  const diseasePages: KansenLink[] = orderedDiseases(w).flatMap((d) =>
    d.diseaseSlugs.slice(0, 1).flatMap((slug) => {
      const e = getDisease(slug);
      return e ? [{ href: `/diseases/${slug}`, ja: e.title, en: e.en?.title ?? e.title }] : [];
    }),
  );
  return (
    <>
      <KansenJsonLd
        name={TITLE}
        description={description()}
        url="/kansen"
        datePublished={KANSEN_PAGE_PUBLISHED}
        dateModified={updatedOf(w)}
        faqs={hubFaqs(w, "ja")}
        breadcrumb={[
          { name: "トップ", url: "/" },
          { name: "宮崎市の感染症の流行状況", url: "/kansen" },
        ]}
      />
      <KansenPageClient posts={posts} diseasePages={diseasePages} />
    </>
  );
}
