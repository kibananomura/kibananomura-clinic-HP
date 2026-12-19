/**
 * HP案内チャットボット用に、app/lib/site.tsx の日本語辞書（const ja）から
 * 診療案内・料金・初診案内などの本文テキストを抜き出し、
 * app/lib/chat-site-text.generated.ts に書き出す。
 *
 * site.tsx は "use client" のため、サーバー側のチャットAPIから直接 import できない。
 * そのため、ここでは文字列リテラルを素朴に抜き出すだけにしている（表示とは無関係）。
 * `npm run build` の前に自動実行される（package.json の prebuild）。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteFile = path.join(root, "app/lib/site.tsx");
const outFile = path.join(root, "app/lib/chat-site-text.generated.ts");

// site.tsx の日本語辞書のセクション名 → チャットボットの参照元として表示する名前とURL
const SECTIONS = {
  features: { title: "当診療所の特長", url: "/" },
  director: { title: "所長紹介", url: "/#director" },
  services: { title: "診療案内", url: "/services" },
  servicesPage: { title: "診療案内（詳細）", url: "/services" },
  access: { title: "アクセス", url: "/#access" },
  pricing: { title: "料金のご案内", url: "/pricing" },
  firstVisit: { title: "初診の方へ", url: "/first-visit" },
  feverVisit: { title: "発熱・感染症の症状がある方へ", url: "/first-visit#fever" },
  news: { title: "お知らせ", url: "/news" },
  privacy: { title: "プライバシーポリシー（個人情報の取り扱い・ホームページの安全性）", url: "/privacy" },
};

const MAX_CHUNK_CHARS = 900;

const source = fs.readFileSync(siteFile, "utf8");
const jaStart = source.indexOf("const ja: SiteDict = {");
const jaEnd = source.indexOf("const en: SiteDict = {");
if (jaStart < 0 || jaEnd < 0) {
  console.error("[chat:gen] ERROR: site.tsx の日本語辞書が見つかりません");
  process.exit(1);
}
// 定数（PARKING_STATUS など）で書かれた値は文字列リテラルとして拾えないので、先に中身へ置き換える。
// 「駐車場」「駐輪場」のような短い見出しは下の strings() で落ちるため、
// { label: "見出し", value: "本文" } と parkingLabel/parkingValue は「見出し：本文」の1行にまとめる。
const parking = {};
const pm = source.match(/export const PARKING_STATUS = \{([\s\S]*?)\} as const;/);
if (pm) for (const m of pm[1].matchAll(/(\w+):\s*"((?:[^"\\]|\\.)*)"/g)) parking[m[1]] = m[2];
const jaSource = source
  .slice(jaStart, jaEnd)
  .replace(/PARKING_STATUS\.(\w+)/g, (_, k) => JSON.stringify(parking[k] ?? ""))
  .replace(/parkingLabel:\s*"([^"]*)",\s*\n\s*parkingValue:\s*"([^"]*)"/g, (_, l, v) => `parkingValue: "${l}：${v}"`)
  .replace(/\{\s*label:\s*"([^"]*)",\s*value:\s*"((?:[^"\\]|\\.)*)"\s*\}/g, (_, l, v) => `"${l}：${v}"`);

// 料金が決まっていない自費診療は、チャットボットの参照からも外す（2026-12-16 所長指示。/pricing・/services の表示と同じ）
// ・料金ページの自費の行：price が「準備中」で approval（承認の説明）がある行。予防接種は残す
// ・診療案内のカード：selfpay-data.ts で priceNote が「準備中」の slug
const selfpaySource = fs.readFileSync(path.join(root, "app/lib/selfpay-data.ts"), "utf8");
// 2026-12-19：SELFPAY_MENU_OPEN が false のあいだ（2027年8月ごろまで）は、料金が決まっている自費の治療も外す
const selfpayMenuOpen = /export const SELFPAY_MENU_OPEN = true;/.test(selfpaySource);
const hiddenSelfPaySlugs = new Set(
  selfpaySource
    .split(/\n  \{\n    slug: "/)
    .slice(1)
    .filter((block) => !selfpayMenuOpen || /\n    priceNote: "準備中/.test(block))
    .map((block) => block.slice(0, block.indexOf('"'))),
);
const visibleJaSource = jaSource
  .replace(/\n {10}\{\n {12}name: "([^"]*)",\n {12}price: "([^"]*)",[\s\S]*?\n {10}\},/g, (block, name, price) =>
    /approval:/.test(block) && !/ワクチン|予防接種/.test(name) && (!selfpayMenuOpen || price.startsWith("準備中")) ? "" : block,
  )
  .replace(/\n {6}\{\n {8}name: "[^"]*",\n {8}desc: "[^"]*",\n {8}slug: "([^"]*)",\n {6}\},/g, (block, slug) =>
    hiddenSelfPaySlugs.has(slug) ? "" : block,
  )
  .replace(/\n\s*\{ label: "[^"]*", slug: "([^"]*)" \},/g, (block, slug) => (hiddenSelfPaySlugs.has(slug) ? "" : block));

// 料金の行（name・price・overview・risks・approval）は1行にまとめ、チャンクの境目で費用とリスクが分かれないようにする
const FIELD_LABELS = { price: "費用", overview: "内容", risks: "主なリスク・副作用", approval: "承認について" };
function joinRow(fields) {
  const name = fields.name ?? "";
  const rest = Object.entries(FIELD_LABELS)
    .filter(([k]) => fields[k])
    .map(([k, label]) => `${label}：${fields[k]}`)
    .join("／");
  return JSON.stringify(rest ? `${name}（${rest}）` : name);
}
const rowSource = visibleJaSource
  .replace(/\n {10}\{\n( {12}\w+: "(?:[^"\\]|\\.)*",\n)+ {10}\},/g, (block) => {
    const fields = {};
    for (const m of block.matchAll(/(\w+): "((?:[^"\\]|\\.)*)"/g)) fields[m[1]] = m[2];
    return fields.name && fields.price ? `\n${joinRow(fields)},` : block;
  })
  .replace(/\{ name: "((?:[^"\\]|\\.)*)", price: "((?:[^"\\]|\\.)*)" \}/g, (_, name, price) => joinRow({ name, price }));

/** 辞書直下（インデント2）のセクションごとに本文を切り出す */
function sectionBody(name) {
  const start = rowSource.search(new RegExp(`\\n  ${name}: \\{`));
  if (start < 0) return "";
  const next = rowSource.slice(start + 1).search(/\n {2}[a-zA-Z]+: [{[]/);
  return next < 0 ? rowSource.slice(start) : rowSource.slice(start, start + 1 + next);
}

/** 文字列リテラルを抜き出し、簡易Markdown（**・__）を取り除く */
function strings(code) {
  const out = [];
  const re = /"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g;
  let m;
  while ((m = re.exec(code))) {
    const raw = (m[1] ?? m[2] ?? "").replace(/\\"/g, '"').replace(/\\n/g, "\n");
    const text = raw.replace(/\*\*|__/g, "").trim();
    // URL・クラス名・短いラベル（3文字以下）は除外する
    if (text.length < 4 || /^(https?:|\/|#|mailto:)/.test(text) || /^[a-z0-9-\s:/.]+$/i.test(text)) continue;
    out.push(text);
  }
  return out;
}

const chunks = [];
for (const [name, { title, url }] of Object.entries(SECTIONS)) {
  const lines = strings(sectionBody(name));
  let current = "";
  for (const line of lines) {
    if (current && current.length + line.length > MAX_CHUNK_CHARS) {
      chunks.push({ title, url, text: current });
      current = "";
    }
    current += (current ? "\n" : "") + line;
  }
  if (current) chunks.push({ title, url, text: current });
}

const output = `// このファイルは scripts/gen-chat-site-text.mjs が自動生成しています。直接編集しないでください。
import type { KnowledgeChunk } from "./chat-knowledge";

export const SITE_TEXT_CHUNKS: KnowledgeChunk[] = ${JSON.stringify(chunks, null, 2)};
`;
fs.writeFileSync(outFile, output);
console.log(`[chat:gen] generated ${chunks.length} chunk(s) → app/lib/chat-site-text.generated.ts`);
