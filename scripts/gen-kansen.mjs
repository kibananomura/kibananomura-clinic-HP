#!/usr/bin/env node
/**
 * 感染症の流行状況ページ（/kansen と /kansen/〇〇）のデータを作る。
 * content/kansen/YYYY-WW.json（宮崎県感染症週報の数字）と、同じ名前の .md（まとめの文。ja / en）を読み、
 * app/lib/kansen-data.generated.ts に書き出す。`npm run build` の前（prebuild）と `npm run dev` の起動時に自動で実行される。
 *
 * 毎週の更新は、新しい週の .json と .md を content/kansen/ に足すだけ。
 * いちばん新しい週が「今週」、それより前の週が推移のグラフと「これまでの週」になる。
 *
 * .md の形（どの見出しも省略できる。past の週は summary だけでよい）:
 *   ## ja
 *   ### summary        今週のまとめ（2〜3文）。これまでの週にもこの文を出す
 *   ### signs          年代別の注意サイン（「- 」の箇条書き）
 *   ### influenza      病気ごとのひとこと（キーは app/lib/kansen.ts の KANSEN_DISEASES と同じ）
 *   ### mycoplasma     基幹定点（マイコプラズマ肺炎）の注記
 *   ## en
 *   （同じ見出し）
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(projectRoot, "content", "kansen");
const outFile = path.join(projectRoot, "app", "lib", "kansen-data.generated.ts");

function log(message) {
  console.log(`[kansen:gen] ${message}`);
}

function parseMarkdown(markdown) {
  const out = { ja: {}, en: {} };
  let lang = null;
  let key = null;
  for (const line of markdown.split(/\r?\n/)) {
    const l = line.match(/^##\s+(ja|en)\s*$/i);
    if (l) {
      lang = l[1].toLowerCase();
      key = null;
      continue;
    }
    const k = line.match(/^###\s+([\w-]+)\s*$/);
    if (k && lang) {
      key = k[1];
      out[lang][key] = [];
      continue;
    }
    if (lang && key) out[lang][key].push(line);
  }
  for (const lang of ["ja", "en"]) {
    for (const [k, lines] of Object.entries(out[lang])) {
      out[lang][k] = lines.join("\n").trim();
      if (!out[lang][k]) delete out[lang][k];
    }
  }
  return out;
}

function checkNum(n, where) {
  if (!n) return;
  if (typeof n.count !== "number" || typeof n.perSite !== "number") {
    throw new Error(`${where}: count と perSite は数字で書いてください`);
  }
}

const files = fs.existsSync(contentDir)
  ? fs.readdirSync(contentDir).filter((f) => /^\d{4}-\d{2}\.json$/.test(f))
  : [];

const weeks = files.map((file) => {
  const id = file.replace(/\.json$/, "");
  const data = JSON.parse(fs.readFileSync(path.join(contentDir, file), "utf8"));
  if (`${data.year}-${String(data.week).padStart(2, "0")}` !== id) {
    throw new Error(`${file}: ファイル名と year / week が合っていません`);
  }
  for (const [key, d] of Object.entries(data.diseases ?? {})) {
    checkNum(d.pref, `${file} ${key}.pref`);
    checkNum(d.prefPrev, `${file} ${key}.prefPrev`);
    checkNum(d.city, `${file} ${key}.city`);
  }
  const mdFile = path.join(contentDir, `${id}.md`);
  const text = fs.existsSync(mdFile) ? parseMarkdown(fs.readFileSync(mdFile, "utf8")) : undefined;
  return { id, ...data, ...(text ? { text } : {}) };
});

weeks.sort((a, b) => (a.year - b.year) * 100 + (a.week - b.week));

const latest = weeks.at(-1);
if (latest && !latest.text?.ja?.summary) {
  log(`WARNING: 今週（${latest.id}）の .md に ### summary がありません`);
}

const output = `// このファイルは scripts/gen-kansen.mjs が content/kansen/ から自動生成しています。直接編集しないでください。
import type { KansenWeek } from "./kansen";

export const KANSEN_WEEKS: KansenWeek[] = ${JSON.stringify(weeks, null, 2)};
`;
fs.writeFileSync(outFile, output);
log(`generated ${weeks.length} week(s)${latest ? `（今週：${latest.id}）` : ""} → app/lib/kansen-data.generated.ts`);
