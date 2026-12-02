import type { Metadata } from "next";
import { BRAND } from "../../lib/brand";
import TopicsPageClient from "./TopicsPageClient";

export const metadata: Metadata = {
  title: `院長ブログで取り上げた病気・症状の一覧 | ${BRAND.ja.titleSuffix}`,
  description:
    "木花のむら総合診療所の院長ブログで取り上げた病気・症状・検査を、公開日・タイトル・タグの一覧にしました。病名や症状で探して、記事へ進めます。",
  alternates: {
    canonical: "/blog/topics",
  },
};

export default function TopicsPage() {
  return <TopicsPageClient />;
}
