import type { Metadata } from "next";
import { BRAND } from "../../lib/brand";
import { Suspense } from "react";
import VotePageClient from "./VotePageClient";
import { currentRound, latestPost, VOTE_GENRES } from "../../lib/blog-vote";

export const metadata: Metadata = {
  title: `所長ブログの投票（次に読みたい記事・ジャンル） | ${BRAND.ja.titleSuffix}`,
  description:
    "木花のむら診療所（2027年10月1日開所予定）の所長ブログで、明後日に読みたい記事と、読みたいジャンルの投票を受け付けています。票の数はその場で見られます。",
  alternates: {
    canonical: "/blog/vote",
  },
  // 日ごとに中身が変わる投票ページなので、検索結果には出さない
  robots: { index: false, follow: true },
};

export default function VotePage() {
  const latest = latestPost ? { slug: latestPost.slug, title: latestPost.ja.title } : undefined;
  return (
    <Suspense>
      <VotePageClient round={currentRound()} genres={VOTE_GENRES} latest={latest} />
    </Suspense>
  );
}
