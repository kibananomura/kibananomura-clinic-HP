#!/usr/bin/env node
/**
 * 予約公開：content/blog-stock/ の原稿のうち、date（YYYY.MM.DD）が今日（日本時間）以前のものを
 * content/blog/ へ移す。移したファイル名を1行ずつ出力する（何もなければ何も出さない）。
 *
 * 依存パッケージなし（GitHub Actions で npm install せずに動かすため）。
 * 公開の順番を変えたいときは、ストック原稿の date を書き換えるだけでよい。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const stockDir = path.join(root, "content", "blog-stock");
const blogDir = path.join(root, "content", "blog");

// 日本時間の今日を YYYY.MM.DD で
const today = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
})
  .format(new Date())
  .replace(/\//g, ".");

// --- 投票の結果で、明後日の記事を入れ替える（content/blog-vote.json。2026-12-29 所長決定） ---
// 回（round＝その日の記事の公開日）の翌日以降に1回だけ決める。候補の1本目が予定どおり明後日の記事、
// 2本目の票が1本目より多ければ、2本の date を入れ替える。同じ数・0票・票が読めないときは予定どおり。
// 結果は decided に書く（何度動いても同じ）。ログは標準エラーへ（標準出力は移したファイル名だけ）
const voteFile = path.join(root, "content", "blog-vote.json");
const VOTE_API = process.env.BLOG_VOTE_API || "https://kibananomura.jp/api/blog-next-vote";

function addDays(date, days) {
  const [y, m, d] = date.split(".").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return `${t.getUTCFullYear()}.${String(t.getUTCMonth() + 1).padStart(2, "0")}.${String(t.getUTCDate()).padStart(2, "0")}`;
}
const dateRe = /^date:\s*"?(\d{4}\.\d{2}\.\d{2})"?\s*$/m;

async function decideVotes() {
  if (!fs.existsSync(voteFile)) return;
  const config = JSON.parse(fs.readFileSync(voteFile, "utf8"));
  let changed = false;
  for (const r of config.rounds ?? []) {
    if (r.decided || !Array.isArray(r.candidates) || r.candidates.length !== 2) continue;
    if (addDays(r.round, 1) > today) continue; // まだ投票中
    const [a, b] = r.candidates;
    let votes = { [a]: 0, [b]: 0 };
    let readOk = false;
    try {
      const res = await fetch(`${VOTE_API}?round=${r.round}`, { headers: { "cache-control": "no-cache" } });
      if (res.ok) {
        const d = await res.json();
        votes = { [a]: Number(d.next?.[a] ?? 0), [b]: Number(d.next?.[b] ?? 0) };
        readOk = true;
      }
    } catch {}
    // 票が読めなかったときは、明後日の朝までは決めずに待つ（数時間後にまた動く）
    if (!readOk && addDays(r.round, 2) > today) {
      console.error(`vote ${r.round}: 票を読めなかったので、次の実行で決めます`);
      continue;
    }
    const fa = path.join(stockDir, `${a}.md`);
    const fb = path.join(stockDir, `${b}.md`);
    if (votes[b] > votes[a] && fs.existsSync(fa) && fs.existsSync(fb)) {
      const ta = fs.readFileSync(fa, "utf8");
      const tb = fs.readFileSync(fb, "utf8");
      const da = ta.match(dateRe)?.[1];
      const db = tb.match(dateRe)?.[1];
      if (da && db) {
        fs.writeFileSync(fa, ta.replace(dateRe, `date: ${db}`));
        fs.writeFileSync(fb, tb.replace(dateRe, `date: ${da}`));
      }
      r.decided = b;
    } else {
      r.decided = a;
    }
    r.votes = votes;
    changed = true;
    console.error(`vote ${r.round}: ${a}=${votes[a]} ${b}=${votes[b]} → ${r.decided}${readOk ? "" : "（票を読めず予定どおり）"}`);
  }
  if (changed) fs.writeFileSync(voteFile, JSON.stringify(config, null, 2) + "\n");
}

await decideVotes();

for (const file of fs.readdirSync(stockDir).sort()) {
  if (!file.endsWith(".md") || file === "README.md") continue;
  const text = fs.readFileSync(path.join(stockDir, file), "utf8");
  const m = text.match(/^date:\s*"?(\d{4}\.\d{2}\.\d{2})"?\s*$/m);
  if (!m || m[1] > today) continue;
  if (fs.existsSync(path.join(blogDir, file))) {
    console.error(`skip ${file}: content/blog に同じ名前があります`);
    continue;
  }
  fs.renameSync(path.join(stockDir, file), path.join(blogDir, file));
  console.log(file);
}
