#!/usr/bin/env node
/**
 * 公開・書き直した記事を、Vercel の公開が済んでから IndexNow（Bing など）へ知らせる。
 * GitHub Actions から呼ぶ（予約公開のあと／content/blog への push のあと）。
 *
 * 使い方: node scripts/indexnow-after-deploy.mjs content/blog/foo.md bar.md /blog/baz
 *   - .md のファイル名は /blog/<slug> に直す
 *   - 各ページが 200 を返すまで最大15分待ってから送る（公開前に送ると無駄になるため）
 *   --recent を付けると、公開後のサイトマップから「最近3日に更新した」ページと、日付のない固定ページも足して送る
 *   （ブログ以外の、病気・症状のページの更新や新しいページも知らせるため。2026-12-15 Bing の指摘「最近公開したページが IndexNow で送られていない」を受けて）
 */
import { execFileSync } from "node:child_process";

const BASE_URL = "https://www.kibananomura.jp";
const MAX_WAIT_MS = 15 * 60 * 1000;
const INTERVAL_MS = 30 * 1000;

function toPath(arg) {
  const s = arg.trim();
  if (!s) return null;
  if (s.startsWith("/")) return s;
  const m = s.match(/([^/]+)\.md$/);
  return m ? `/blog/${m[1]}` : null;
}

const args = process.argv.slice(2);
const recent = args.includes("--recent");
const paths = [...new Set(args.filter((a) => a !== "--recent").flatMap((a) => a.split(/\s+/)).map(toPath).filter(Boolean))];
if (paths.length === 0 && !recent) {
  console.log("知らせるページはありません。");
  process.exit(0);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function isLive(path) {
  try {
    const res = await fetch(`${BASE_URL}${path}`, { redirect: "follow", signal: AbortSignal.timeout(15000) });
    return res.ok;
  } catch {
    return false;
  }
}

// push 直後は前の版が出ているので、Vercel のビルドが始まるまで少し待つ
await sleep(90 * 1000);
const start = Date.now();
let pending = [...paths];
while (pending.length > 0 && Date.now() - start < MAX_WAIT_MS) {
  const results = await Promise.all(pending.map(isLive));
  pending = pending.filter((_, i) => !results[i]);
  if (pending.length > 0) await sleep(INTERVAL_MS);
}
const live = paths.filter((p) => !pending.includes(p));
if (recent) {
  // 新しい版のサイトマップが出るまで少し待ってから読む
  await sleep(60 * 1000);
  try {
    const xml = await (await fetch(`${BASE_URL}/sitemap.xml`, { signal: AbortSignal.timeout(20000) })).text();
    const since = Date.now() - 3 * 24 * 60 * 60 * 1000;
    for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const loc = m[1].match(/<loc>(.*?)<\/loc>/)?.[1];
      const mod = m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
      if (!loc) continue;
      if (!mod || Date.parse(mod) >= since) {
        const p = loc.replace(BASE_URL, "") || "/";
        if (!live.includes(p)) live.push(p);
      }
    }
  } catch (e) {
    console.warn(`サイトマップを読めませんでした: ${e}`);
  }
}
if (pending.length > 0) console.warn(`公開を確かめられなかったので送らないページ: ${pending.join(" ")}`);
if (live.length === 0) process.exit(0);

execFileSync("node", ["scripts/indexnow-submit.mjs", ...live], { stdio: "inherit" });
