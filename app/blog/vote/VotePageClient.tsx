"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import SectionHeading from "../../components/SectionHeading";
import { useSite } from "../../lib/site";
import { withWbr } from "../../lib/jp-break";
import type { VoteGenre, VoteRound } from "../../lib/blog-vote";

type Question = "next" | "genre";
type Counts = { next: Record<string, number>; genre: Record<string, number> };

const storageKey = (round: string, q: Question) => `blog-next-vote:${round}:${q}`;

function jaDate(date: string) {
  const [y, m, d] = date.split(".").map(Number);
  return `${m}月${d}日（${"日月火水木金土"[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}）`;
}

function readSaved(round: string, q: Question): string | undefined {
  try {
    return localStorage.getItem(storageKey(round, q)) ?? undefined;
  } catch {
    return undefined;
  }
}

/** 1つの選択肢（押すと投票。票の数と帯を見せる） */
function Option({
  label,
  note,
  votes,
  total,
  selected,
  onPick,
}: {
  label: string;
  note?: string;
  votes?: number;
  total: number;
  selected: boolean;
  onPick: () => void;
}) {
  const share = total > 0 && votes ? Math.round((votes / total) * 100) : 0;
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={selected}
      className={`relative w-full overflow-hidden rounded-2xl border-2 px-4 py-3 text-left transition-colors ${
        selected ? "border-primary bg-primary/5" : "border-primary/20 bg-surface hover:border-primary/50"
      }`}
    >
      <span className="absolute inset-y-0 left-0 bg-accent/50" style={{ width: `${share}%` }} aria-hidden="true" />
      <span className="relative flex items-start justify-between gap-3">
        <span className="min-w-0">
          <span className="jp-wrap block text-[15px] font-bold leading-relaxed text-ink">
            {selected && <span className="mr-1 text-primary">✓</span>}
            {withWbr(label)}
          </span>
          {note && <span className="jp-wrap mt-0.5 block text-xs leading-relaxed text-ink/60">{withWbr(note)}</span>}
        </span>
        <span className="shrink-0 text-sm font-bold text-primary-dark">{votes === undefined ? "…" : `${votes}票`}</span>
      </span>
    </button>
  );
}

export default function VotePageClient({
  round,
  genres,
  latest,
}: {
  round?: VoteRound;
  genres: VoteGenre[];
  latest?: { slug: string; title: string };
}) {
  const { lang } = useSite();
  const from = useSearchParams().get("from");
  const [counts, setCounts] = useState<Counts | undefined>();
  const [pickedNow, setPicked] = useState<Partial<Record<Question, string>>>({});
  // この端末で前に選んだもの（サーバー描画時は「なし」）。選び直しもできる
  const savedNext = useSyncExternalStore(() => () => {}, () => (round ? readSaved(round.round, "next") : undefined), () => undefined);
  const savedGenre = useSyncExternalStore(() => () => {}, () => (round ? readSaved(round.round, "genre") : undefined), () => undefined);
  const picked: Partial<Record<Question, string>> = {
    next: pickedNow.next ?? savedNext,
    genre: pickedNow.genre ?? savedGenre,
  };
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (!round) return;
    fetch(`/api/blog-next-vote?round=${round.round}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : undefined))
      .then((d) => d && setCounts({ next: d.next ?? {}, genre: d.genre ?? {} }))
      .catch(() => {});
  }, [round]);

  if (lang === "en") {
    return (
      <section className="section-pad bg-cream page-top">
        <div className="container-page text-center">
          <SectionHeading eyebrow="Vote" title="Blog vote" as="h1" />
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink/70">
            This vote is held in Japanese only. Please switch the site to Japanese to take part.
          </p>
          <Link href="/blog" className="mt-8 inline-block rounded-full border border-primary/40 bg-surface px-5 py-2.5 text-sm font-bold text-primary-dark">
            Read the director&apos;s blog
          </Link>
        </div>
      </section>
    );
  }

  const vote = (q: Question, choice: string) => {
    if (!round || closed) return;
    const before = picked[q];
    if (before === choice) return;
    setPicked((p) => ({ ...p, [q]: choice }));
    try {
      localStorage.setItem(storageKey(round.round, q), choice);
    } catch {}
    // 押した分をその場で数に足す（選び直しは前の分を引く）
    setCounts((c) => {
      if (!c) return c;
      const m = { ...c[q] };
      m[choice] = (m[choice] ?? 0) + 1;
      if (before && m[before]) m[before] -= 1;
      return { ...c, [q]: m };
    });
    fetch("/api/blog-next-vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ round: round.round, question: q, choice }),
    })
      .then((r) => {
        if (r.status === 409) setClosed(true);
      })
      .catch(() => {});
  };

  const stale = !!from && !!latest && from !== latest.slug;
  const hasNext = !!round && round.candidates.length === 2;
  const total = (q: Question) => Object.values(counts?.[q] ?? {}).reduce((a, b) => a + b, 0);

  return (
    <section className="section-pad relative overflow-hidden bg-cream page-top">
      <div className="container-page relative">
        <SectionHeading eyebrow="Vote" title="所長ブログの投票" as="h1" />

        {(stale || closed) && latest && (
          <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-primary/30 bg-surface px-5 py-4 text-sm leading-relaxed text-ink/80">
            <p className="font-bold text-primary-dark">この記事の投票は締め切りました</p>
            <p className="mt-1">
              いまは、最新の記事「
              <Link href={`/blog/${latest.slug}`} className="font-bold text-primary underline">
                {latest.title}
              </Link>
              」の日の投票を受け付けています。
            </p>
          </div>
        )}

        {!round ? (
          <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-relaxed text-ink/70">
            いまは投票を受け付けていません。始まったら、その日の最新の記事の最後にボタンが出ます。
          </p>
        ) : (
          <div className="mx-auto mt-8 grid max-w-2xl gap-10">
            <p className="text-center text-[15px] leading-relaxed text-ink/75">
              {hasNext ? "質問は2つです。どちらか1つだけでも大丈夫です。" : "読みたいジャンルを1つ選んでください。"}
              選び直すこともできます。票の数は、その場で見られます。
            </p>

            {hasNext && (
              <div>
                <h2 className="text-lg font-bold text-ink">
                  ① {jaDate(round.targetDate)}に読みたい記事は、どちらですか？
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink/55">
                  票の多かった方を{jaDate(round.targetDate)}に公開し、もう1本はあとの日に公開します。同じ数のときは予定どおり（上の記事）です。
                </p>
                <div className="mt-4 grid gap-3">
                  {round.candidates.map((c) => (
                    <Option
                      key={c.slug}
                      label={c.title}
                      note={c.excerpt}
                      votes={counts ? counts.next[c.slug] ?? 0 : undefined}
                      total={total("next")}
                      selected={picked.next === c.slug}
                      onPick={() => vote("next", c.slug)}
                    />
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-lg font-bold text-ink">{hasNext ? "② " : ""}読みたいジャンルは、どれですか？</h2>
              <p className="mt-1 text-xs leading-relaxed text-ink/55">
                1つ選んでください。数は、これまでのすべての日の合計です。これからの記事づくりに使います。
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {genres.map((g) => (
                  <Option
                    key={g.id}
                    label={g.ja}
                    votes={counts ? counts.genre[g.id] ?? 0 : undefined}
                    total={total("genre")}
                    selected={picked.genre === g.id}
                    onPick={() => vote("genre", g.id)}
                  />
                ))}
              </div>
            </div>

            <p className="text-center text-xs leading-relaxed text-ink/50">
              お名前などの入力はいりません。同じ方が何度押しても1票です（選び直すと入れ替わります）。投票は、次の記事が出る翌朝までです。
            </p>
          </div>
        )}

        <div className="mt-10 text-center">
          <Link href="/blog" className="rounded-full border border-primary/40 bg-surface px-5 py-2.5 text-sm font-bold text-primary-dark">
            所長ブログの一覧へ
          </Link>
        </div>
      </div>
    </section>
  );
}
