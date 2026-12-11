"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import SectionHeading from "../../components/SectionHeading";
import { useSite } from "../../lib/site";
import { upcomingPosts } from "../../lib/blog";
import { withWbr } from "../../lib/jp-break";

const storageKey = (slug: string) => `blog-upcoming-vote:${slug}`;

// 公開予定日は変わることがあるので、日付ではなく「12月中旬ごろ」の形で見せる
function roughDate(date: string, ja: boolean) {
  const [, m, d] = date.split(".").map(Number);
  if (!m || !d) return "";
  const part = d <= 10 ? (ja ? "上旬" : "early") : d <= 20 ? (ja ? "中旬" : "mid") : ja ? "下旬" : "late";
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return ja ? `${m}月${part}ごろ` : `${part} ${months[m - 1]}`;
}

function VoteButton({ slug, ja }: { slug: string; ja: boolean }) {
  // この端末で前に押したか（サーバー描画時は「まだ」）。保存できない環境でも、ボタンは使える
  const saved = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return localStorage.getItem(storageKey(slug)) === "1";
      } catch {
        return false;
      }
    },
    () => false
  );
  const [pressed, setPressed] = useState(false);
  const done = pressed || saved;

  const send = () => {
    setPressed(true);
    try {
      localStorage.setItem(storageKey(slug), "1");
    } catch {}
    fetch("/api/blog-upcoming-vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    }).catch(() => {});
  };

  return done ? (
    <p className="rounded-full bg-accent/70 px-4 py-2 text-sm font-bold text-primary-dark">
      {ja ? "リクエストを受け付けました。ありがとうございます" : "Request received. Thank you!"}
    </p>
  ) : (
    <button
      type="button"
      onClick={send}
      className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white transition-transform hover:scale-105 hover:bg-primary-dark"
    >
      {ja ? "早く読みたい" : "I want to read this sooner"}
    </button>
  );
}

export default function UpcomingPageClient() {
  const { lang } = useSite();
  const ja = lang === "ja";

  return (
    <section className="section-pad relative overflow-hidden bg-cream page-top">
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Coming soon"
          title={ja ? "近日公開の所長ブログ" : "Upcoming posts from the director"}
          as="h1"
        />
        <p className="mx-auto mt-4 max-w-xl text-center text-[15px] leading-relaxed text-ink/75">
          {ja
            ? "これから公開する予定の記事です。早く読みたい記事があれば「早く読みたい」を押してください。リクエストの多い記事は、公開を早めることがあります。"
            : "These posts are scheduled to be published soon. Tap “I want to read this sooner” on any you'd like to read first. Posts with many requests may be published earlier."}
        </p>
        <p className="mx-auto mt-2 max-w-xl text-center text-xs leading-relaxed text-ink/50">
          {ja
            ? "押した数はホームページには表示しません。お名前などの入力は不要です。公開予定の記事や順番は、変わることがあります。"
            : "Request counts are not shown on the site, and no name is needed. Upcoming posts and their order may change."}
        </p>

        {upcomingPosts.length === 0 ? (
          <p className="mx-auto mt-10 max-w-xl text-center text-sm text-ink/60">
            {ja ? "いまは、公開を待っている記事はありません。" : "There are no upcoming posts right now."}
          </p>
        ) : (
          <ul className="mx-auto mt-8 grid max-w-3xl gap-4">
            {upcomingPosts.map((p) => {
              const c = ja ? p.ja : p.en;
              return (
                <li
                  key={p.slug}
                  id={p.slug}
                  className="scroll-mt-28 rounded-2xl border border-dashed border-primary/30 bg-surface/90 px-5 py-4"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-accent px-2.5 py-0.5 font-bold text-primary-dark">
                      {ja ? "近日公開" : "Coming soon"}
                    </span>
                    {c.subcategory && <span className="text-ink/55">{c.subcategory}</span>}
                    <span className="text-ink/45">{roughDate(p.date, ja)}</span>
                  </div>
                  <h2 className="jp-wrap mt-2 text-[15px] font-bold leading-relaxed text-ink">{withWbr(c.title)}</h2>
                  {c.excerpt && <p className="jp-wrap mt-1 text-sm leading-relaxed text-ink/65">{withWbr(c.excerpt)}</p>}
                  <div className="mt-3">
                    <VoteButton slug={p.slug} ja={ja} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-10 text-center">
          <Link href="/blog" className="rounded-full border border-primary/40 bg-surface px-5 py-2.5 text-sm font-bold text-primary-dark">
            {ja ? "公開中の所長ブログを見る" : "Read published posts"}
          </Link>
        </div>
      </div>
    </section>
  );
}
