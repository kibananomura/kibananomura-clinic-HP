import { BASE_URL } from "../lib/seo";
import type { KansenFaq } from "../lib/kansen";

const PHYSICIAN = {
  "@type": "Physician",
  name: "野村信介",
  jobTitle: "所長",
  url: `${BASE_URL}/director`,
} as const;

/**
 * /kansen と /kansen/〇〇 の構造化データ。
 * 毎週書き直すページなので、dateModified（HPを書き直した日）を必ず入れる。よくある質問は FAQPage にする。
 */
export default function KansenJsonLd({
  name,
  description,
  url,
  datePublished,
  dateModified,
  faqs,
  breadcrumb,
}: {
  name: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  faqs: KansenFaq[];
  breadcrumb: { name: string; url: string }[];
}) {
  const page = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name,
    description,
    url: `${BASE_URL}${url}`,
    inLanguage: "ja",
    datePublished,
    dateModified,
    lastReviewed: dateModified,
    author: PHYSICIAN,
    reviewedBy: PHYSICIAN,
    about: { "@type": "Place", name: "宮崎県宮崎市" },
    isBasedOn: "宮崎県感染症情報センター「宮崎県感染症週報」",
    disclaimer:
      "このページは宮崎県感染症週報の数字をもとにした一般的な情報で、診断を行うものではありません。実際の診断・治療には受診が必要です。",
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumb.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.name,
      item: `${BASE_URL}${b.url}`,
    })),
  };
  return (
    <>
      {[page, faq, crumbs].map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
    </>
  );
}
