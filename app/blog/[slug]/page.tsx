import type { Metadata } from "next";
import { BRAND } from "../../lib/brand";
import { BASE_URL } from "../../lib/seo";
import { notFound } from "next/navigation";
import { currentRound, jaDate, showsVoteButton } from "../../lib/blog-vote";
import { getPost, getContent, getAdjacentPosts, getSeriesNumber } from "../../lib/blog";
import BlogArticleClient from "./BlogArticleClient";
import BreadcrumbJsonLd from "../../components/BreadcrumbJsonLd";
import ArticleJsonLd from "../../components/ArticleJsonLd";
import { getDisease } from "../../lib/diseases-data";
import { getRelatedDiseaseSlugs, type RelatedLink } from "../../lib/related-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return { title: `所長ブログ | ${BRAND.ja.titleSuffix}` };
  }
  const c = getContent(post, "ja");
  return {
    title: `${c.seoTitle ?? c.title} | 所長ブログ | ${BRAND.ja.titleSuffix}`,
    description: c.seoDescription ?? c.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: `${c.seoTitle ?? c.title} | 所長ブログ`,
      description: c.seoDescription ?? c.excerpt,
      url: `${BASE_URL}/blog/${slug}`,
      type: "article",
      images: [
        {
          url: `${BASE_URL}${post.cover}${post.coverVersion ? `?v=${post.coverVersion}` : ""}`,
          width: post.coverWidth,
          height: post.coverHeight,
          alt: c.title,
        },
      ],
    },
  };
}

export default async function BlogArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const adj = getAdjacentPosts(post.slug);
  const round = currentRound();
  const vote = round && showsVoteButton(slug) ? { hasNext: round.candidates.length === 2, targetLabel: jaDate(round.targetDate) } : undefined;
  const title = getContent(post, "ja").title;
  const relatedDiseases: RelatedLink[] = getRelatedDiseaseSlugs(slug).flatMap((diseaseSlug) => {
    const d = getDisease(diseaseSlug);
    return d ? [{ slug: d.slug, titleJa: d.title, titleEn: d.en?.title ?? d.title }] : [];
  });
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "トップ", url: "/" },
          { name: "開業前ブログ", url: "/blog" },
          { name: title, url: `/blog/${slug}` },
        ]}
      />
      {post && (
        <ArticleJsonLd
          slug={slug}
          title={title}
          description={getContent(post, "ja").seoDescription ?? getContent(post, "ja").excerpt}
          updated={post.updated}
          cover={post.cover}
          date={post.date}
          sources={post.sources}
        />
      )}
      <BlogArticleClient
        post={post}
        prev={adj.prev && { slug: adj.prev.slug, ja: { title: adj.prev.ja.title }, en: { title: adj.prev.en.title } }}
        next={adj.next && { slug: adj.next.slug, ja: { title: adj.next.ja.title }, en: { title: adj.next.en.title } }}
        seriesNumber={getSeriesNumber(post)}
        relatedDiseases={relatedDiseases}
        vote={vote}
      />
    </>
  );
}
