import type { Metadata } from "next";
import { BRAND } from "../../lib/brand";
import UpcomingPageClient from "./UpcomingPageClient";

export const metadata: Metadata = {
  title: `近日公開の院長ブログ（早く読みたい記事を教えてください） | ${BRAND.ja.titleSuffix}`,
  description:
    "木花のむら総合診療所（2027年10月1日開院予定）の院長ブログで、これから公開する記事の一覧です。早く読みたい記事のボタンを押してください。リクエストの多い記事は、公開を早めることがあります。",
  alternates: {
    canonical: "/blog/upcoming",
  },
};

export default function UpcomingPage() {
  return <UpcomingPageClient />;
}
