#!/usr/bin/env node
/**
 * content/blog/*.md（1記事1ファイルの原稿）を読み込み、
 * app/lib/blog-data.generated.ts を書き出す。
 *
 * 原稿フォーマット:
 *   ---
 *   date: 2026.06.01
 *   cover: /blog/xxx.png
 *   coverPosition: object-top   (省略可)
 *   category_ja: ...
 *   category_en: ...
 *   title_ja: ...
 *   title_en: ...
 *   excerpt_ja: ...
 *   excerpt_en: ...
 *   ---
 *
 *   ## ja
 *   本文（空行区切りで段落）
 *
 *   ![キャプション](/blog/image.png)
 *
 *   ## en
 *   本文（同上）
 *
 * ファイル名がそのまま記事の slug になる（例: hajimemashite.md → /blog/hajimemashite）。
 * 記事の並び順は date の昇順。
 */
import fs from "node:fs";
import crypto from "node:crypto";

/**
 * 表紙画像の幅・高さと、中身から作った短い版番号を返す。
 * SNS（Facebook等）は画像をURLごとに覚えるため、表紙を差し替えたら
 * og:image のURLに ?v=版番号 を付けて読み直させる。幅・高さを伝えると
 * 初回のシェアでも画像がすぐ表示される。
 */
function coverMeta(cover) {
  const file = path.join(projectRoot, "public", cover.replace(/^\//, ""));
  if (!fs.existsSync(file)) return {};
  const buf = fs.readFileSync(file);
  const v = crypto.createHash("sha1").update(buf).digest("hex").slice(0, 8);
  let width;
  let height;
  if (buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") {
    width = buf.readUInt32BE(16);
    height = buf.readUInt32BE(20);
  } else if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        height = buf.readUInt16BE(i + 5);
        width = buf.readUInt16BE(i + 7);
        break;
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return { coverVersion: v, coverWidth: width, coverHeight: height };
}
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(projectRoot, "content", "blog");
// 予約公開を待っている原稿（サイトには載せず、「近日公開予定」の予告にだけ使う）
const stockDir = path.join(projectRoot, "content", "blog-stock");
const outFile = path.join(projectRoot, "app", "lib", "blog-data.generated.ts");

function log(message) {
  console.log(`[blog:gen] ${message}`);
}

function splitSections(markdown) {
  const lines = markdown.split(/\r?\n/);
  const sections = {};
  let current = null;
  for (const line of lines) {
    const heading = line.match(/^##\s+(ja|en)\s*$/i);
    if (heading) {
      current = heading[1].toLowerCase();
      sections[current] = [];
      continue;
    }
    if (current) sections[current].push(line);
  }
  return {
    ja: (sections.ja || []).join("\n").trim(),
    en: (sections.en || []).join("\n").trim(),
  };
}

function parseBlocks(sectionText, slug, lang) {
  if (!sectionText) return [];
  const paragraphs = sectionText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return paragraphs.map((p) => {
    // ![キャプション](/blog/x.jpg) か、挿絵用の ![何の図か（alt）](/blog/figs/x.jpg "キャプション")
    const imageMatch = p.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
    if (imageMatch) {
      const [, first, src, title] = imageMatch;
      const caption = title ?? first;
      const alt = title ? first : undefined;
      // 縦長の写真は、横を切らずにそのままの形で出す（幅・高さを記事データに入れる）
      const { coverWidth: width, coverHeight: height } = coverMeta(src);
      return {
        kind: "image",
        src,
        ...(caption ? { caption } : {}),
        ...(alt ? { alt } : {}),
        ...(width && height ? { width, height } : {}),
      };
    }
    return { kind: "text", text: p };
  });
}

function fail(message) {
  console.error(`[blog:gen] ERROR: ${message}`);
  process.exit(1);
}

// frontmatter の youtube（所長が記事の内容を話したショート動画のID。例: xhlr0E9nWo8）
function parseYoutube(raw, file) {
  if (raw === undefined || raw === null || raw === "") return undefined;
  const id = String(raw).trim();
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) fail(`${file}: "youtube" must be an 11-character video ID`);
  return id;
}

// frontmatter の sources（参考にした資料）を [{ label, url? }] に整える。
function parseSources(raw, file) {
  if (raw === undefined || raw === null) return undefined;
  if (!Array.isArray(raw)) fail(`${file}: "sources" must be a list`);
  return raw.map((item, i) => {
    if (!item || typeof item.label !== "string" || !item.label.trim()) {
      fail(`${file}: sources[${i}] needs a "label"`);
    }
    if (item.url !== undefined && !/^https?:\/\//.test(String(item.url))) {
      fail(`${file}: sources[${i}].url must start with http(s)://`);
    }
    return item.url ? { label: item.label.trim(), url: String(item.url) } : { label: item.label.trim() };
  });
}

// 記事どうしのつながり：frontmatter の related と、本文中の /blog/〇〇 へのリンク。
function collectLinks(data, content) {
  const explicit = Array.isArray(data.related) ? data.related.map(String) : [];
  const inBody = [...content.matchAll(/\]\(\/blog\/([a-z0-9-]+)\)/g)].map((m) => m[1]);
  return [...new Set([...explicit, ...inBody])];
}

// 予約公開待ちの原稿（タイトルと予定日だけ読む）
function readStock() {
  if (!fs.existsSync(stockDir)) return [];
  return fs
    .readdirSync(stockDir)
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(stockDir, file), "utf8"));
      return {
        slug: file.replace(/\.md$/, ""),
        date: String(data.date ?? ""),
        titleJa: data.title_ja,
        titleEn: data.title_en,
        excerptJa: data.excerpt_ja || "",
        excerptEn: data.excerpt_en || "",
        subcategoryJa: data.subcategory_ja || data.category_ja || "",
        subcategoryEn: data.subcategory_en || data.category_en || "",
        links: collectLinks(data, content),
      };
    })
    .filter((p) => /^\d{4}\.\d{2}\.\d{2}$/.test(p.date) && p.titleJa && p.titleEn);
}

// 記事の末尾に出す「関連する所長ブログ」と「近日公開予定」を決める。
// 双方向（A→B なら B→A も）でつなぎ、つながりのない記事は同じ分類の新しい記事で補う。
function attachRelated(posts, rawLinks) {
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const stock = readStock();
  const stockBySlug = new Map(stock.map((p) => [p.slug, p]));
  const links = new Map();
  const add = (a, b) => {
    if (a === b) return;
    if (!links.has(a)) links.set(a, []);
    if (!links.get(a).includes(b)) links.get(a).push(b);
  };
  for (const [slug, targets] of rawLinks) for (const t of targets) { add(slug, t); add(t, slug); }
  for (const sp of stock) for (const t of sp.links) { add(t, sp.slug); }

  for (const post of posts) {
    const linked = links.get(post.slug) ?? [];
    const related = linked.filter((s) => bySlug.has(s)).slice(0, 5);
    // つながりが少ない記事は、同じサブ分類 → 同じカテゴリの新しい記事で補う
    for (const keyOf of [(p) => p.ja.subcategory ?? p.ja.category, (p) => p.ja.category]) {
      if (related.length >= 2) break;
      const key = keyOf(post);
      const same = [...posts]
        .reverse()
        .filter((p) => p.slug !== post.slug && !related.includes(p.slug) && keyOf(p) === key)
        .slice(0, 3 - related.length)
        .map((p) => p.slug);
      related.push(...same);
    }
    if (related.length > 0) {
      post.related = related.map((s) => {
        const p = bySlug.get(s);
        return { slug: s, ja: p.ja.title, en: p.en.title };
      });
    }
    const upcoming = linked
      .filter((s) => !bySlug.has(s) && stockBySlug.has(s))
      .map((s) => stockBySlug.get(s))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 2)
      .map((p) => ({ slug: p.slug, ja: p.titleJa, en: p.titleEn }));
    if (upcoming.length > 0) post.upcoming = upcoming;
  }
}

function generate() {
  if (!fs.existsSync(contentDir)) {
    fail(`content directory not found: ${contentDir}`);
  }

  const files = fs
    .readdirSync(contentDir)
    .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md")
    .sort();

  if (files.length === 0) {
    fail(`no .md files found in ${contentDir}`);
  }

  const rawLinks = new Map();
  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(contentDir, file), "utf8");
    const { data, content } = matter(raw);

    const required = [
      "date",
      "cover",
      "category_ja",
      "category_en",
      "title_ja",
      "title_en",
      "excerpt_ja",
      "excerpt_en",
    ];
    for (const key of required) {
      if (!data[key]) fail(`${file}: frontmatter is missing "${key}"`);
    }

    const { ja, en } = splitSections(content);
    if (!ja) fail(`${file}: missing "## ja" section`);
    if (!en) fail(`${file}: missing "## en" section`);

    rawLinks.set(slug, collectLinks(data, content));
    return {
      slug,
      date: String(data.date),
      ...(data.order ? { order: Number(data.order) } : {}),
      updated: data.updated ? String(data.updated) : undefined,
      cover: data.cover,
      coverPosition: data.coverPosition || undefined,
      ...coverMeta(data.cover),
      youtube: parseYoutube(data.youtube, file),
      ...(data.youtube_minutes ? { youtubeMinutes: Number(data.youtube_minutes) } : {}),
      sources: parseSources(data.sources, file),
      ja: {
        category: data.category_ja,
        subcategory: data.subcategory_ja || undefined,
        title: data.title_ja,
        excerpt: data.excerpt_ja,
        seoTitle: data.seo_title_ja || undefined,
        seoDescription: data.seo_description_ja || undefined,
        body: parseBlocks(ja, slug, "ja"),
      },
      en: {
        category: data.category_en,
        subcategory: data.subcategory_en || undefined,
        title: data.title_en,
        excerpt: data.excerpt_en,
        seoTitle: data.seo_title_en || undefined,
        seoDescription: data.seo_description_en || undefined,
        body: parseBlocks(en, slug, "en"),
      },
    };
  });

  // 同じ日付の記事は frontmatter の order が大きいほど新しい扱い（一覧の上に出る）
  posts.sort((a, b) => a.date.localeCompare(b.date) || (a.order ?? 0) - (b.order ?? 0));
  attachRelated(posts, rawLinks);

  const banner = `// このファイルは自動生成です。手で編集しないでください。
// 元データ: content/blog/*.md （npm run blog:gen で再生成）
`;
  // 予約公開待ちの記事の一覧（/blog/upcoming の「早く読みたい」ページ用。公開済みのものは除く）
  const published = new Set(posts.map((p) => p.slug));
  const upcomingAll = readStock()
    .filter((p) => !published.has(p.slug))
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((p) => ({
      slug: p.slug,
      date: p.date,
      ja: { title: p.titleJa, excerpt: p.excerptJa, subcategory: p.subcategoryJa },
      en: { title: p.titleEn, excerpt: p.excerptEn, subcategory: p.subcategoryEn },
    }));
  const body = `${banner}\nimport type { BlogPost, UpcomingPost } from "./blog";\n\nexport const generatedPosts: BlogPost[] = ${JSON.stringify(
    posts,
    null,
    2
  )};\n\nexport const generatedUpcoming: UpcomingPost[] = ${JSON.stringify(upcomingAll, null, 2)};\n`;

  fs.writeFileSync(outFile, body, "utf8");
  log(`generated ${posts.length} post(s) → ${path.relative(projectRoot, outFile)}`);
}

generate();
