import config from "../../content/blog-vote.json";
import { posts, getUpcoming, type BlogPost } from "./blog";

/**
 * 所長ブログ末尾の投票（2026-12-29 所長決定）。
 * - その日の最新記事（日本語）にだけ「投票する」ボタンを出す。翌朝に新しい記事が公開されると、前の記事のボタンは消える
 * - 押した先（/blog/vote）で2問：①明後日に読みたい記事（候補が組める日だけ） ②読みたいジャンル
 * - どちらも積み上げ式で票の数を見せる（①はその回ごと、②はすべての回の合計）
 * 設定は content/blog-vote.json。①の結果は毎朝の予約公開（scripts/publish-scheduled.mjs）が記事の date の入れ替えに使う。
 */

export type VoteGenre = { id: string; ja: string };
export type VoteCandidate = { slug: string; title: string; excerpt: string; subcategory: string };
export type VoteRound = {
  round: string; // その回の記事の公開日（YYYY.MM.DD）
  targetDate: string; // 明後日（候補を公開する日）
  candidates: VoteCandidate[]; // 2本そろわない日は空（ジャンルだけ）
};

type RawRound = { round: string; candidates: string[]; decided?: string };

export const VOTE_START: string = config.start;
export const VOTE_GENRES: VoteGenre[] = config.genres;
const RAW_ROUNDS: RawRound[] = config.rounds as RawRound[];

/** YYYY.MM.DD に日数を足す */
export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split(".").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return `${t.getUTCFullYear()}.${String(t.getUTCMonth() + 1).padStart(2, "0")}.${String(t.getUTCDate()).padStart(2, "0")}`;
}

/** 「1月21日（木）」の形 */
export function jaDate(date: string): string {
  const [y, m, d] = date.split(".").map(Number);
  const w = "日月火水木金土"[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${m}月${d}日（${w}）`;
}

/** いちばん新しい公開済みの記事（このビルドの時点） */
export const latestPost: BlogPost | undefined = posts[posts.length - 1];

/** いま受け付けている回。始める日より前、または記事がなければ undefined */
export function currentRound(): VoteRound | undefined {
  if (!latestPost || latestPost.date < VOTE_START) return undefined;
  const round = latestPost.date;
  const raw = RAW_ROUNDS.find((r) => r.round === round);
  const candidates: VoteCandidate[] = [];
  if (raw && !raw.decided && raw.candidates.length === 2) {
    for (const slug of raw.candidates) {
      const p = getUpcoming(slug);
      if (p) candidates.push({ slug, title: p.ja.title, excerpt: p.ja.excerpt, subcategory: p.ja.subcategory });
    }
  }
  return { round, targetDate: addDays(round, 2), candidates: candidates.length === 2 ? candidates : [] };
}

/** この記事にボタンを出すか（その日の最新記事だけ） */
export function showsVoteButton(slug: string): boolean {
  return !!currentRound() && latestPost?.slug === slug;
}

/** 票を受け付けてよい選択肢か */
export function isValidChoice(round: VoteRound, question: string, choice: string): boolean {
  if (question === "genre") return VOTE_GENRES.some((g) => g.id === choice);
  if (question === "next") return round.candidates.some((c) => c.slug === choice);
  return false;
}
