"use client";

import BlogLineCta from "../../components/BlogLineCta";
import BlogSurveyCta from "../../components/BlogSurveyCta";
import BlogVoteCta, { type BlogVoteInfo } from "../../components/BlogVoteCta";
import Link from "next/link";
import Image from "next/image";
import { SoftBlob } from "../../components/Decor";
import BlogRichText from "../../components/BlogRichText";
import { useSite } from "../../lib/site";
import type { BlogPost } from "../../lib/blog";

// ブログの全データを画面側に送らないよう、記事と前後の記事はサーバー（page.tsx）から受け取る（2027-01-02 表示を速くするため）
export type AdjacentPost = { slug: string; ja: { title: string }; en: { title: string } };
const getContent = <T extends { ja: unknown; en: unknown }>(p: T, lang: string) => (lang === "en" ? p.en : p.ja) as T["ja"];
const seriesLabel = (n: number, lang: string) => (lang === "en" ? `Part ${n}` : `第${n}話`);
import type { RelatedLink } from "../../lib/related-content";
import { withWbr } from "../../lib/jp-break";
import BlogRequestNote from "../../components/BlogRequestNote";
import BlogFeedback from "../../components/BlogFeedback";
import ShareButtons from "../../components/ShareButtons";
import { YOUTUBE_URL } from "../../lib/site-config";
import SnsFollowLinks from "../../components/SnsFollowLinks";
import Breadcrumbs from "../../components/Breadcrumbs";

/** 記事の終わりに /kansen への入口を出す記事（感染症・子どもの熱など） */
const KANSEN_ENTRY_POSTS = new Set([
  "kodomo-netsu-jushin",
  "kodomo-outo-geri-suibun",
  "fuyu-shokuchudoku",
  "flu-vaccine-timing",
  "influenza-vaccine-mayoi",
  "furumisuto-hana-no-jotai",
  "touen-toukou-itsukara",
  "kansen-dousen-bunri",
  "kaze-taisho-ryoho",
]);

export default function BlogArticle({
  post,
  prev,
  next,
  seriesNumber,
  relatedDiseases = [],
  vote,
}: {
  post: BlogPost;
  prev?: AdjacentPost;
  next?: AdjacentPost;
  seriesNumber?: number;
  relatedDiseases?: RelatedLink[];
  vote?: BlogVoteInfo;
}) {
  const { t, lang } = useSite();
  const c = getContent(post, lang);

  return (
    <article className="relative overflow-hidden bg-cream pb-24 page-top">
      <SoftBlob className="absolute -right-24 top-32 h-80 w-80 bg-sky/30" />
      <SoftBlob className="absolute -left-16 bottom-12 h-72 w-72 bg-primary/10" />

      <div className="container-page relative">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs parentHref="/blog" current={c.title} />
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-card">
            <Image
              src={post.cover}
              alt={c.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className={`object-cover ${post.coverPosition ?? "object-center"}`}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            <time className="font-bold text-primary-dark">{post.date}</time>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary-dark">
              {c.category}
            </span>
            {seriesNumber && (
              <span className="rounded-full border border-primary/30 px-3 py-1 text-xs font-bold text-primary-dark/80">
                {seriesLabel(seriesNumber, lang)}
              </span>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-bold leading-relaxed text-ink sm:text-3xl">
            {withWbr(c.title)}
          </h1>

          <p className="mt-3 text-xs leading-relaxed text-ink/55">
            {lang === "en" ? "Written and reviewed by " : "執筆・確認："}
            <Link
              href="/about#director"
              className="font-bold text-primary-dark underline decoration-primary/30 underline-offset-2"
            >
              {lang === "en" ? "Shinsuke Nomura, MD, Director" : "所長 野村信介（医師）"}
            </Link>
            <span className="mx-1.5 text-ink/30">|</span>
            {lang === "en" ? "Last reviewed: " : "確認日："}
            <time dateTime={post.date.replace(/\./g, "-")}>{post.date}</time>
          </p>

          {post.youtube && (
            <a
              href="#video"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#FF0000]/10 px-4 py-2 text-sm font-bold text-[#c00] transition-colors hover:bg-[#FF0000]/15"
            >
              <span aria-hidden="true">▶</span>
              {post.youtubeMinutes
                ? lang === "en"
                  ? `Watch the ${post.youtubeMinutes}-minute video (in Japanese)`
                  : `所長がくわしくお話しする動画（約${post.youtubeMinutes}分）もあります`
                : lang === "en"
                  ? "Watch the short video (in Japanese)"
                  : "所長が短くお話しする動画もあります"}
            </a>
          )}

          <div className="mt-8 space-y-5">
            {c.body.map((block, i) =>
              block.kind === "text" ? (
                <BlogRichText key={i} text={block.text} />
              ) : (
                <figure key={i} className="my-8">
                  <div
                    className={`relative overflow-hidden rounded-2xl shadow-card ${
                      block.width && block.height && block.height > block.width
                        ? "mx-auto w-full max-w-[420px]"
                        : block.width && block.height
                          ? "w-full"
                          : "aspect-[16/9]"
                    }`}
                    style={
                      // 縦長の写真や 3:2 の挿絵も切らずに出す（幅・高さが分かる画像はその比率で）
                      block.width && block.height
                        ? { aspectRatio: `${block.width} / ${block.height}` }
                        : undefined
                    }
                  >
                    <Image
                      src={block.src}
                      alt={block.alt ?? block.caption ?? ""}
                      fill
                      sizes="(max-width: 768px) 100vw, 768px"
                      className="object-cover"
                    />
                  </div>
                  {block.caption && (
                    <figcaption className="mt-2 text-center text-xs text-ink/55">
                      {block.caption}
                    </figcaption>
                  )}
                </figure>
              )
            )}
          </div>

          {post.youtube && (
            <section id="video" className="mt-12 scroll-mt-28 rounded-3xl bg-surface/90 p-6 shadow-card sm:p-8">
              <h2 className="text-lg font-bold text-ink">
                {post.youtubeMinutes
                  ? lang === "en"
                    ? `Watch: the director explains (about ${post.youtubeMinutes} min)`
                    : `動画でも：所長がくわしくお話しします（約${post.youtubeMinutes}分）`
                  : lang === "en"
                    ? "Watch: a short talk by the director"
                    : "動画でも：所長が短くお話しします"}
              </h2>
              <div
                className={`mx-auto mt-5 w-full overflow-hidden rounded-2xl bg-ink shadow-card ${
                  post.youtubeMinutes ? "aspect-video" : "aspect-[9/16] max-w-[300px]"
                }`}
              >
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${post.youtube}`}
                  title={c.title}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
              <div className="mt-5 flex flex-wrap justify-center gap-3 text-sm">
                <a
                  href={
                    post.youtubeMinutes
                      ? `https://www.youtube.com/watch?v=${post.youtube}`
                      : `https://www.youtube.com/shorts/${post.youtube}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#c00]/30 px-4 py-2 font-bold text-[#c00] transition-colors hover:bg-[#FF0000]/5"
                >
                  {lang === "en" ? "Open on YouTube" : "YouTubeで見る"}
                </a>
                <a
                  href={`${YOUTUBE_URL}?sub_confirmation=1`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#c00] px-4 py-2 font-bold text-white transition-colors hover:bg-[#a00]"
                >
                  {lang === "en" ? "Subscribe to the channel" : "チャンネル登録"}
                </a>
              </div>
              <p className="mt-4 text-center text-xs leading-relaxed text-ink/55">
                {post.youtubeMinutes
                  ? lang === "en"
                    ? "This video is general information. If you have worrying symptoms, please see a doctor."
                    : "動画は一般的な情報です。気になる症状があるときは、医療機関にご相談ください。"
                  : lang === "en"
                    ? "This video is general information. Please talk to your doctor before stopping or changing any medicine."
                    : "動画は一般的な情報です。お薬をやめる・変えるときは、主治医にご相談ください。"}
              </p>
            </section>
          )}

          {post.sources && post.sources.length > 0 && (
            <div className="mt-10 border-t border-accent pt-5">
              <p className="text-sm font-bold text-ink/60">
                {lang === "en" ? "References" : "参考にした資料"}
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                {post.sources.map((source) => (
                  <li key={source.label} className="text-xs leading-relaxed text-ink/60">
                    {source.url ? (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-words underline decoration-ink/30 underline-offset-2 hover:text-primary-dark"
                      >
                        {source.label}
                      </a>
                    ) : (
                      source.label
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-ink/45">
                {lang === "en"
                  ? "This article reflects the information available when it was written. For your own symptoms and treatment, please consult a doctor."
                  : "記事の内容は、執筆時点の資料にもとづいています。ご自身の症状や治療については、医師にご相談ください。"}
              </p>
            </div>
          )}

          <ShareButtons path={`/blog/${post.slug}`} title={c.title} lang={lang} />

          {/* 感染症の記事から、今週の宮崎市の流行状況（/kansen）へ（2026-12-19 所長：入口を強く） */}
          {KANSEN_ENTRY_POSTS.has(post.slug) && (
            <Link
              href="/kansen"
              className="mt-10 flex items-center justify-between gap-3 rounded-3xl border border-primary/25 bg-surface/90 px-6 py-4 text-sm font-bold text-primary-dark shadow-card hover:bg-accent/60"
            >
              <span>{lang === "en" ? "This week's infections in Miyazaki City (updated weekly)" : "今週の宮崎市の感染症の流行状況（毎週更新）"}</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}

          {relatedDiseases.length > 0 && (
            <div className="mt-10 rounded-3xl bg-surface/90 p-6 shadow-card sm:p-7">
              <p className="text-base font-bold text-primary-dark">
                {lang === "en" ? "Learn more about the condition" : "関連する病気の解説"}
              </p>
              <ul className="mt-3 space-y-2">
                {relatedDiseases.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/diseases/${d.slug}`}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-primary/15 px-4 py-3 text-sm font-bold text-ink transition-colors hover:bg-accent/60 hover:text-primary-dark"
                    >
                      <span className="jp-wrap">{withWbr(lang === "en" ? d.titleEn : d.titleJa)}</span>
                      <span aria-hidden="true" className="shrink-0 text-primary">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {((post.related && post.related.length > 0) || (post.upcoming && post.upcoming.length > 0)) && (
            <div className="mt-6 rounded-3xl bg-surface/90 p-6 shadow-card sm:p-7">
              <p className="text-base font-bold text-primary-dark">
                {lang === "en" ? "Related posts from the director" : "関連する所長ブログ"}
              </p>
              <ul className="mt-3 space-y-2">
                {post.related?.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/blog/${r.slug}`}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-primary/15 px-4 py-3 text-sm font-bold text-ink transition-colors hover:bg-accent/60 hover:text-primary-dark"
                    >
                      <span className="jp-wrap">{withWbr(lang === "en" ? r.en : r.ja)}</span>
                      <span aria-hidden="true" className="shrink-0 text-primary">→</span>
                    </Link>
                  </li>
                ))}
                {post.upcoming?.map((u) => (
                  <li
                    key={u.ja}
                    className="flex flex-col items-start gap-1.5 rounded-2xl border border-dashed border-primary/25 px-4 py-3 text-sm text-ink/60"
                  >
                    <span className="shrink-0 rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-primary-dark">
                      {lang === "en" ? "Coming soon" : "近日公開"}
                    </span>
                    <span className="jp-wrap">{withWbr(lang === "en" ? u.en : u.ja)}</span>
                    <Link
                      href={u.slug ? `/blog/upcoming#${u.slug}` : "/blog/upcoming"}
                      className="mt-1 text-xs font-bold text-primary hover:text-primary-dark"
                    >
                      {lang === "en" ? "Want to read it sooner? →" : "早く読みたい方はこちら →"}
                    </Link>
                  </li>
                ))}
              </ul>
              {post.upcoming && post.upcoming.length > 0 && (
                <p className="mt-3 text-xs leading-relaxed text-ink/45">
                  {lang === "en"
                    ? "Upcoming posts and their order may change."
                    : "公開予定の記事や順番は、変わることがあります。リクエストの多い記事は、公開を早めることがあります。"}
                </p>
              )}
            </div>
          )}

          {lang !== "en" && <BlogVoteCta slug={post.slug} vote={vote} className="mt-12" />}

          <BlogLineCta lang={lang === "en" ? "en" : "ja"} slug={post.slug} className="mt-12" />

          {lang !== "en" && <BlogSurveyCta className="mt-6" />}

          <BlogFeedback slug={post.slug} className="mt-8" />

          <SnsFollowLinks className="mt-6" />

          <BlogRequestNote className="mt-6" showSns={false} showMail />

          <nav className="mt-12 grid gap-4 border-t border-accent pt-8 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/blog/${prev.slug}`}
                className="group rounded-2xl bg-surface/90 p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="text-xs font-bold text-primary">
                  ← {t.blog.prev}
                </span>
                <p className="jp-wrap mt-1 text-sm font-bold text-ink group-hover:text-primary-dark">
                  {withWbr(getContent(prev, lang).title)}
                </p>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {next ? (
              <Link
                href={`/blog/${next.slug}`}
                className="group rounded-2xl bg-surface/90 p-5 text-right shadow-card transition-all hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="text-xs font-bold text-primary">
                  {t.blog.next} →
                </span>
                <p className="jp-wrap mt-1 text-sm font-bold text-ink group-hover:text-primary-dark">
                  {withWbr(getContent(next, lang).title)}
                </p>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
          </nav>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-full bg-surface px-5 py-2.5 text-sm font-bold text-primary-dark shadow-card transition-transform hover:scale-105"
            >
              <span aria-hidden="true">←</span>
              {t.blog.backToList}
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-soft transition-transform hover:scale-105 hover:bg-primary-dark"
            >
              {t.common.backHome}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
