"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import SectionHeading from "../../components/SectionHeading";
import { useSite } from "../../lib/site";
import { posts } from "../../lib/blog";
import { BLOG_TAGS } from "../../lib/blog-tags";
import { withWbr } from "../../lib/jp-break";

/**
 * 所長ブログで取り上げた病気・症状の一覧（/blog/topics）。
 * 公開済みの「健康・予防の話」の記事を、公開日・分類・タイトル・タグで並べ、言葉で絞り込める。
 * タグは app/lib/blog-tags.ts。予約中の記事は公開された日から自動で並ぶ。
 */

const HEALTH_CATEGORY = "健康・予防の話";
const norm = (s: string) => s.normalize("NFKC").toLowerCase().replace(/\s+/g, "");

export default function TopicsPageClient() {
  const { lang } = useSite();
  const ja = lang === "ja";
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string | null>(null);
  // LINEリッチメニューなどから ?q=発熱 のように開いたら、その言葉で絞り込んだ状態にする
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) {
      setQuery(q);
      // 絞り込みで開いたときは、結果の一覧（「絞り込み中」の表示）から見せる
      if (!window.location.hash) {
        window.setTimeout(() => document.getElementById("results")?.scrollIntoView({ block: "start" }), 400);
      }
    }
  }, []);

  const rows = useMemo(
    () =>
      posts
        .filter((p) => p.ja.category === HEALTH_CATEGORY)
        .map((p) => {
          const c = ja ? p.ja : p.en;
          const tags = (BLOG_TAGS[p.slug]?.[ja ? "ja" : "en"] ?? []).slice();
          return { slug: p.slug, date: p.date, group: c.subcategory ?? "", title: c.title, tags, excerpt: c.excerpt };
        })
        .sort((a, b) => b.date.localeCompare(a.date)),
    [ja]
  );

  const groups = useMemo(() => {
    const count = new Map<string, number>();
    for (const r of rows) if (r.group) count.set(r.group, (count.get(r.group) ?? 0) + 1);
    return [...count.entries()].sort((a, b) => b[1] - a[1]);
  }, [rows]);

  const q = norm(query);
  // 検索の言葉に当てはまる記事（分類で絞る前）。分類ボタンの（数）は、この中の件数を出す
  const matched = rows.filter((r) => !q || norm([r.title, r.group, r.excerpt, ...r.tags].join(" ")).includes(q));
  const matchCount = (g: string) => matched.filter((r) => r.group === g).length;
  const shown = matched.filter((r) => !group || r.group === group);

  return (
    <section className="section-pad relative overflow-hidden bg-cream page-top">
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Topics"
          title={ja ? "所長ブログで取り上げた病気・症状" : "Conditions and symptoms covered in the blog"}
          as="h1"
        />
        <p className="mx-auto mt-4 max-w-xl text-center text-[15px] leading-relaxed text-ink/75">
          {ja
            ? "これまでの所長ブログで取り上げた病気・症状・検査の一覧です。病名や症状の言葉で探すか、タグを押すと、その言葉の記事だけを表示します。"
            : "A list of the conditions, symptoms and tests covered in the director's blog. Search by keyword, or tap a tag to show only those posts."}
        </p>

        <div className="mx-auto mt-6 max-w-3xl">
          <label htmlFor="topic-search" className="sr-only">
            {ja ? "病名・症状で探す" : "Search by condition or symptom"}
          </label>
          <input
            id="topic-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ja ? "例：腹痛、高血圧、インフルエンザ" : "e.g. abdominal pain, blood pressure, influenza"}
            className="w-full rounded-full border border-primary/30 bg-surface px-5 py-3 text-[15px] shadow-soft focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          {/* 感染症の週報はブログから /kansen（毎週書き直す1ページ）へ移した（2026-12-19）。LINEの「感染症週報」などから来た人を案内する */}
          {/感染症|週報|流行|インフル|コロナ|胃腸炎|ノロ|溶連菌|rsウイルス|rsv|flu|covid|infection/i.test(query) && (
            <Link
              href="/kansen"
              className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-primary/25 bg-surface px-5 py-3 text-sm font-bold text-primary-dark shadow-card hover:bg-accent/60"
            >
              <span>{ja ? "今週の宮崎市の感染症の流行状況（毎週更新）はこちら" : "This week's infections in Miyazaki City (updated weekly)"}</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm">
            <button
              type="button"
              onClick={() => setGroup(null)}
              className={`rounded-full px-3 py-1 font-bold ring-1 ring-primary/30 ${group === null ? "bg-primary text-white" : "bg-surface text-primary-dark"}`}
            >
              {ja ? "すべて" : "All"}（{matched.length}）
            </button>
            {groups.map(([g]) => {
              // （数）は検索の言葉に当てはまる記事の数。0件の分類は薄く表示する（2026-12-03 所長の案）
              const n = matchCount(g);
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroup(group === g ? null : g)}
                  className={`rounded-full px-3 py-1 font-bold ring-1 ring-primary/30 ${
                    group === g ? "bg-primary text-white" : n === 0 ? "bg-surface/60 text-ink/35" : "bg-surface text-primary-dark"
                  }`}
                >
                  {g}（{n}）
                </button>
              );
            })}
          </div>
          <p id="results" className="mt-4 text-center text-xs text-ink/55">
            {(query || group) && (
              <span className="mr-2 font-bold text-primary-dark">
                {ja ? "絞り込み中：" : "Filter: "}
                {group && `${group}`}
                {group && query && " ＋ "}
                {query && (ja ? `「${query}」` : `"${query}"`)}
              </span>
            )}
            {ja ? `${shown.length}本の記事` : `${shown.length} posts`}
            {(query || group) && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setGroup(null);
                }}
                className="ml-3 font-bold text-primary underline"
              >
                {ja ? "条件をクリア" : "Clear"}
              </button>
            )}
          </p>
        </div>

        <ul className="mx-auto mt-4 max-w-3xl divide-y divide-primary/10 rounded-2xl bg-surface/90 ring-1 ring-primary/15">
          {shown.map((r) => (
            <li key={r.slug} className="px-4 py-4 sm:px-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/55">
                <time dateTime={r.date.replace(/\./g, "-")}>{r.date}</time>
                {r.group && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setGroup(r.group);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="rounded-full bg-accent/60 px-2 py-0.5 font-bold text-primary-dark">
                    {r.group}
                  </button>
                )}
              </div>
              <Link href={`/blog/${r.slug}`} className="jp-wrap mt-1 block text-[15px] font-bold leading-relaxed text-ink hover:text-primary">
                {withWbr(r.title)}
              </Link>
              {r.tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {r.tags.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setGroup(null);
                        setQuery(t);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="rounded-full border border-primary/25 px-2.5 py-0.5 text-xs text-primary-dark hover:bg-accent/50"
                    >
                      #{t}
                    </button>
                  ))}
                </div>
              )}
            </li>
          ))}
          {shown.length === 0 && (
            <li className="px-5 py-8 text-center text-sm text-ink/60">
              {ja
                ? "見つかりませんでした。別の言葉で探すか、右下の「キバナビに質問する」でお尋ねください。"
                : "No posts found. Try another word, or ask Kibanavi from the button at the bottom right."}
            </li>
          )}
        </ul>

        <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm">
          <Link href="/blog" className="rounded-full border border-primary/40 bg-surface px-5 py-2.5 font-bold text-primary-dark">
            {ja ? "所長ブログのトップへ" : "Back to the blog"}
          </Link>
          <Link href="/blog/upcoming" className="rounded-full border border-primary/40 bg-surface px-5 py-2.5 font-bold text-primary-dark">
            {ja ? "近日公開の記事" : "Upcoming posts"}
          </Link>
        </div>
      </div>
    </section>
  );
}
