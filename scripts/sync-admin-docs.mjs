#!/usr/bin/env node
// Syncs internal business PDFs from the local 資料 folder into Vercel Blob
// (private store) and regenerates app/admin/manifest.json. Run this any time
// a new PDF is created in the 資料 folder, so the /admin page stays up to date.
//
// Files are NOT copied into public/ anymore — doing so used to bundle tens of
// MB of internal PDFs into every single Vercel deployment snapshot, which was
// the main driver of the project's Deployment Storage usage. They now live in
// a private Vercel Blob store instead, and app/admin-docs/[...path]/route.ts
// proxies requests to it (still gated by the existing Basic Auth middleware).
//
// Scope: business documents only. Personal/sensitive documents (income tax filings,
// personal qualification certificates, sole-proprietorship filing forms) are
// intentionally excluded — see EXCLUDE_FILES / EXCLUDE_DIRS below.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { put } from "@vercel/blob";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");
const SOURCE_ROOT = path.resolve(PROJECT_ROOT, "../../../木花のむら診療所_資料");
const MANIFEST_PATH = path.join(PROJECT_ROOT, "app", "admin", "manifest.json");
// 送ったファイルの中身の記号（ハッシュ）。中身が変わったファイルだけを Blob に送るために使う（gitには入れない）
const HASH_CACHE_PATH = path.join(PROJECT_ROOT, ".cache", "admin-docs-sync.json");

const BLOB_TOKEN = process.env.BLOB_READ_WRITE_TOKEN;

// Folders under 資料 that must never be published (personal/identity documents).
// 所長向け研修資料：スタッフに見せないため載せない（2026-12-13 所長指示）
const EXCLUDE_DIRS = new Set(["院長資格証明書", "所長向け研修資料"]);

// Individual files that must never be published even if their parent folder is included.
const EXCLUDE_FILES = new Set([
  "r4syotoku.pdf", // 院長個人の所得税資料
  "個人事業の開業届出書.pdf",
  "青色申告取りやめ書.pdf",
]);

// Folder name -> { slug, label, order } for display grouping on /admin.
const CATEGORY_MAP = {
  "労務規程一式_20261015": { slug: "labor-regulations", label: "労務規程一式（就業規則・賃金規程・各種規程）", order: 1 },
  "雇用契約書": { slug: "employment-contracts", label: "雇用契約書", order: 2 },
  "就業規則案": { slug: "work-rules-draft", label: "就業規則（旧案・給与等級表）", order: 3 },
  "採用案内": { slug: "recruiting", label: "採用案内", order: 4 },
  "採用面接質問チェックシート": { slug: "interview-checklist", label: "採用面接チェックシート", order: 5 },
  "事前研修資料_労務編": { slug: "pre-opening-training-labor", label: "事前研修資料（労務編）", order: 5.5 },
  "事前研修資料_研修台帳": { slug: "pre-opening-training", label: "事前研修資料（理念・カリキュラム・研修資料）", order: 5.6 },
  "事前研修資料_持ち出し版": { slug: "pre-opening-training-takeout", label: "事前研修資料（持ち出し版・印刷して番号を付けて渡す）", order: 5.7 },
  "医療機器見積価格_総まとめ": { slug: "equipment-summary", label: "医療機器見積価格（総まとめ）", order: 6 },
  "医療機器見積書": { slug: "equipment-quotes", label: "医療機器見積書（個別）", order: 7 },
  "CT導入検討資料": { slug: "ct-review", label: "CT導入検討資料", order: 8 },
  "電カル検討": { slug: "emr-review", label: "電子カルテ検討資料", order: 9 },
  "薬局面談資料": { slug: "pharmacy-meetings", label: "薬局面談資料", order: 10 },
  "社労士面談資料": { slug: "labor-consultant-meetings", label: "社労士面談資料", order: 11 },
  "税理士面談資料": { slug: "tax-accountant-meetings", label: "税理士面談資料", order: 12 },
  "事業計画書": { slug: "business-plan", label: "事業計画書", order: 13 },
  "20260916AAO予算書関連": { slug: "aao-budget", label: "建築AAO予算書関連", order: 14 },
  "20260903宮崎銀行面談②": { slug: "miyazaki-bank-meeting", label: "銀行面談資料（宮崎銀行）", order: 15 },
  "銀行提出資料": { slug: "bank-submission", label: "銀行提出資料", order: 16 },
  "土地関連": { slug: "land", label: "土地関連", order: 17 },
  "診療圏調査": { slug: "catchment-survey", label: "診療圏調査", order: 18 },
  "競合調査": { slug: "competitor-survey", label: "競合調査", order: 19 },
  // 「ガイドライン」フォルダは学会等が発行する第三者の著作物（診療ガイドライン）であり、
  // 院長自身の業務資料ではないため、著作権上の配慮から /admin には掲載しない。
  "収支計画": { slug: "revenue-plan", label: "収支計画", order: 21 },
  "BCP_事業継続計画": { slug: "bcp", label: "事業継続計画（BCP）", order: 22 },
};

// サブフォルダ名がこれに一致する場合、改定前の古い版として扱う（一覧には表示するが、
// 表示名に接頭辞を付けて最新版と区別し、並び順も最後にする）
const ARCHIVE_DIR_NAME = "過去版";

function listDocs(dir, isArchived = false) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const childIsArchived = isArchived || entry.name.normalize("NFC") === ARCHIVE_DIR_NAME;
      out.push(...listDocs(path.join(dir, entry.name), childIsArchived));
      continue;
    }
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".pdf")) continue;
    const name = entry.name.normalize("NFC");
    if (EXCLUDE_FILES.has(name)) continue;
    const pdfPath = path.join(dir, entry.name);
    const htmlPath = pdfPath.slice(0, -4) + ".html";
    out.push({
      pdfPath,
      htmlPath: fs.existsSync(htmlPath) ? htmlPath : null,
      isArchived,
    });
  }
  return out;
}

// 2026-12-02：毎回すべて（約150ファイル）を送り直して Hobby の操作回数の上限を超え、Blob が止まった。
// いまは「中身が変わったファイル」だけを送る。判定は (1) 前回送ったときのハッシュと同じか、
// (2) ハッシュの記録がない場合は、前回の manifest に同じ場所があり、ファイルの更新が前回の作成より前か。
let previous = { generatedAt: null, blobUrls: new Map() };
let hashCache = {};
let uploaded = 0;
// --dry-run：送らずに、送るファイルの一覧だけを出す（manifest もハッシュの記録も書かない）
const DRY_RUN = process.argv.includes("--dry-run");
let skipped = 0;

function loadPrevious() {
  try {
    const m = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf-8"));
    const urls = new Map();
    for (const c of m.categories ?? []) {
      for (const f of c.files ?? []) {
        if (f.blobUrl) urls.set(new URL(f.blobUrl).pathname, f.blobUrl);
        if (f.blobHtmlUrl) urls.set(new URL(f.blobHtmlUrl).pathname, f.blobHtmlUrl);
      }
    }
    previous = { generatedAt: m.generatedAt ? Date.parse(m.generatedAt) : null, blobUrls: urls };
  } catch {}
  try {
    hashCache = JSON.parse(fs.readFileSync(HASH_CACHE_PATH, "utf-8"));
  } catch {}
}

function saveHashCache() {
  fs.mkdirSync(path.dirname(HASH_CACHE_PATH), { recursive: true });
  fs.writeFileSync(HASH_CACHE_PATH, JSON.stringify(hashCache, null, 1) + "\n", "utf-8");
}

async function uploadToBlob(pathname, filePath, contentType) {
  const body = fs.readFileSync(filePath);
  const hash = createHash("sha256").update(body).digest("hex");
  const prevUrl = previous.blobUrls.get("/" + pathname.split("/").map(encodeURIComponent).join("/"));
  const cached = hashCache[pathname];
  const unchanged = cached
    ? cached === hash
    : !!previous.generatedAt && fs.statSync(filePath).mtimeMs < previous.generatedAt;
  if (prevUrl && unchanged) {
    hashCache[pathname] = hash;
    skipped += 1;
    return prevUrl;
  }
  if (DRY_RUN) {
    console.log(`[送る予定] ${pathname}`);
    uploaded += 1;
    return prevUrl ?? `(未送信) ${pathname}`;
  }
  const blob = await put(pathname, body, {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType,
    token: BLOB_TOKEN,
  });
  hashCache[pathname] = hash;
  saveHashCache(); // 途中で止まっても、送れた分は次回送り直さない
  uploaded += 1;
  return blob.url;
}

async function main() {
  if (!BLOB_TOKEN) {
    console.error("BLOB_READ_WRITE_TOKEN is not set. Add it to .env.local before running this script.");
    process.exit(1);
  }
  if (!fs.existsSync(SOURCE_ROOT)) {
    console.error(`Source folder not found: ${SOURCE_ROOT}`);
    process.exit(1);
  }

  loadPrevious();
  const categories = {};

  for (const topEntry of fs.readdirSync(SOURCE_ROOT, { withFileTypes: true })) {
    if (!topEntry.isDirectory()) continue;
    // macOS stores filenames in NFD; normalize to NFC so lookups against
    // CATEGORY_MAP (written in this source file as NFC) match correctly.
    const dirName = topEntry.name.normalize("NFC");
    if (EXCLUDE_DIRS.has(dirName)) continue;
    const meta = CATEGORY_MAP[dirName];
    if (!meta) {
      console.warn(`[skip] Unmapped folder (add to CATEGORY_MAP to publish): ${dirName}`);
      continue;
    }

    const srcDir = path.join(SOURCE_ROOT, topEntry.name);
    const docs = listDocs(srcDir).sort((a, b) => {
      if (a.isArchived !== b.isArchived) return a.isArchived ? 1 : -1;
      return a.pdfPath.localeCompare(b.pdfPath);
    });
    if (docs.length === 0) continue;

    const files = [];
    for (const doc of docs) {
      const pdfBaseName = path.basename(doc.pdfPath).normalize("NFC");
      const blobPdfUrl = await uploadToBlob(
        `${meta.slug}/${pdfBaseName}`,
        doc.pdfPath,
        "application/pdf"
      );
      const stat = fs.statSync(doc.pdfPath);

      let htmlUrl = null;
      let blobHtmlUrl = null;
      if (doc.htmlPath) {
        const htmlBaseName = path.basename(doc.htmlPath).normalize("NFC");
        blobHtmlUrl = await uploadToBlob(
          `${meta.slug}/${htmlBaseName}`,
          doc.htmlPath,
          "text/html; charset=utf-8"
        );
        htmlUrl = `/admin-docs/${meta.slug}/${encodeURIComponent(htmlBaseName)}`;
      }

      files.push({
        name: (doc.isArchived ? "【過去版】" : "") + pdfBaseName.replace(/\.pdf$/i, ""),
        url: `/admin-docs/${meta.slug}/${encodeURIComponent(pdfBaseName)}`,
        blobUrl: blobPdfUrl,
        htmlUrl,
        blobHtmlUrl,
        sizeKB: Math.round(stat.size / 1024),
        modified: stat.mtime.toISOString().slice(0, 10),
      });
    }

    categories[meta.slug] = {
      label: meta.label,
      order: meta.order,
      files,
    };
  }

  const sortedCategories = Object.values(categories).sort((a, b) => a.order - b.order);

  if (DRY_RUN) {
    console.log(`（dry-run）送る予定：${uploaded}件／変わっていないので送らない：${skipped}件`);
    return;
  }
  // 中身（一覧）が前回と同じなら、作成日時も前回のままにする（変更がないのに manifest が変わらないように）
  let generatedAt = new Date().toISOString();
  try {
    const prev = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf-8"));
    if (JSON.stringify(prev.categories) === JSON.stringify(sortedCategories)) generatedAt = prev.generatedAt;
  } catch {}
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(
    MANIFEST_PATH,
    JSON.stringify(
      { generatedAt, categories: sortedCategories },
      null,
      2
    ) + "\n",
    "utf-8"
  );

  const totalFiles = sortedCategories.reduce((n, c) => n + c.files.length, 0);
  saveHashCache();
  console.log(`${totalFiles} document(s) across ${sortedCategories.length} categories. Blobへ送った：${uploaded}件／変わっていないので送らなかった：${skipped}件`);
  console.log(`Manifest: ${MANIFEST_PATH}`);
}

main();
