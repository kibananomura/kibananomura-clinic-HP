import type { Metadata } from "next";
import { BRAND } from "../lib/brand";
import BlogPageClient from "./BlogPageClient";

export const metadata: Metadata = {
  title: `開業前ブログ（所長コラム・開所準備の様子） | ${BRAND.ja.titleSuffix}`,
  description:
    "聞きたかったけど、聞けなかった。そんな「からだの疑問」に、木花のむら診療所（宮崎市熊野、2027年10月1日開所予定）の所長がお答えするブログです。暮らしのことや開所までの様子、診療への想いもお伝えします。",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return <BlogPageClient />;
}
