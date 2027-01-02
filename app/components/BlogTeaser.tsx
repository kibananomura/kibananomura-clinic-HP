"use client";

import Link from "next/link";
import FadeIn from "./FadeIn";
import SectionHeading from "./SectionHeading";
import { SoftBlob, Blossom } from "./Decor";
import { useSite } from "../lib/site";
// ブログの全データを画面側に送らないよう、記事はサーバー（app/page.tsx）から受け取る（2027-01-02 表示を速くするため）
export type BlogTeaserItem = {
  slug: string;
  date: string;
  ja: { category: string; title: string; excerpt: string };
  en: { category: string; title: string; excerpt: string };
};

export default function BlogTeaser({ items }: { items: BlogTeaserItem[] }) {
  const { t, lang } = useSite();
  // 新着順（posts は日付の古い順）。更新の多さが伝わるよう4本
  const latest = items;

  return (
    <section id="blog" className="section-pad relative overflow-hidden bg-cream">
      <SoftBlob className="absolute -left-24 top-20 h-80 w-80 bg-blossom/20" />
      <SoftBlob className="absolute -right-16 bottom-12 h-72 w-72 bg-primary/10" />
      <Blossom className="absolute right-8 top-12 hidden h-9 w-9 opacity-70 sm:block" />

      <div className="container-page relative">
        <FadeIn>
          <SectionHeading eyebrow={t.blog.eyebrow} title={t.blog.latestHeading} />
          <p className="mx-auto mt-4 max-w-2xl text-center text-base font-bold leading-relaxed text-primary-dark sm:text-lg [text-wrap:balance]">
            {t.blog.subtitle}
          </p>
        </FadeIn>

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
          {latest.map((post, i) => {
            const c = lang === "en" ? post.en : post.ja;
            return (
              <FadeIn as="article" key={post.slug} delay={(i % 2) * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block h-full rounded-2xl bg-surface/90 p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-soft"
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <time className="font-bold text-primary-dark">
                      {post.date}
                    </time>
                    <span className="rounded-full bg-accent px-2.5 py-0.5 font-bold text-primary-dark">
                      {c.category}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-ink transition-colors group-hover:text-primary-dark">
                    {c.title}
                  </h3>
                  <p className="mt-2 line-clamp-1 text-sm leading-relaxed text-ink/70">
                    {c.excerpt}
                  </p>
                </Link>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.15} className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3.5 font-bold text-white shadow-soft transition-transform hover:scale-105 hover:bg-primary-dark"
          >
            {t.blog.viewAll}
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
