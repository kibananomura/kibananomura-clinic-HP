import Link from "next/link";
import { currentRound, jaDate, showsVoteButton } from "../lib/blog-vote";

/**
 * 所長ブログの記事の最後に出す投票ボタン（2026-12-29 所長決定）。
 * その日の最新記事（日本語）にだけ出す。翌朝に新しい記事が公開されると、前の記事からは消える。
 */
export default function BlogVoteCta({ slug, className = "" }: { slug: string; className?: string }) {
  const round = currentRound();
  if (!round || !showsVoteButton(slug)) return null;
  const hasNext = round.candidates.length === 2;

  return (
    <div className={`rounded-2xl border-2 border-primary/40 bg-surface px-5 py-5 text-center ${className}`}>
      <p className="font-bold text-primary-dark [word-break:keep-all]">
        {hasNext ? `${jaDate(round.targetDate)}の記事を、投票で決めます` : "次に読みたいジャンルを教えてください"}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-ink/60">
        {hasNext
          ? "2本の候補から、読みたい方を選んでください。読みたいジャンルもお聞きします。票の数はその場で見られます。"
          : "選ぶだけ・数秒です。票の数はその場で見られ、これからの記事づくりに使います。"}
      </p>
      <Link
        href={`/blog/vote?from=${slug}`}
        className="mt-3 inline-block rounded-full bg-primary px-7 py-2.5 text-sm font-bold text-white transition-transform hover:scale-105 hover:bg-primary-dark"
      >
        投票する
      </Link>
      <p className="mt-2 text-[11px] text-ink/45">お名前などの入力はいりません。投票は、次の記事が出る翌朝までです。</p>
    </div>
  );
}
