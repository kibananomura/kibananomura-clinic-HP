/**
 * 宮崎市の感染症の流行状況（/kansen と /kansen/〇〇）の決まりと、数字から文を作る関数。
 * 数字は content/kansen/YYYY-WW.json（宮崎県感染症週報）→ scripts/gen-kansen.mjs → kansen-data.generated.ts。
 *
 * 書き方の決まり（2026-12-19 所長）
 * - 「1か所あたりの届け出の平均」と書く。定点の数を1日あたりに割り直さない
 * - 定点の種類（インフルエンザ・新型コロナの定点／小児科の定点／基幹定点）がちがう病気どうしを、数字で比べない
 * - 注意報・警報の「目安」は、宮崎県の週報に載っている参考値（令和6年度まで運用した基準値）。県が警報を出したという意味ではない
 */
import { KANSEN_WEEKS } from "./kansen-data.generated";

export type Lang = "ja" | "en";
export type KansenNum = { count: number; perSite: number };
export type KansenDiseaseWeek = {
  pref?: KansenNum;
  prefPrev?: KansenNum;
  city?: KansenNum;
  /** 保健所ごとの「1か所あたり」。キーは AREAS の key */
  areas?: Record<string, number>;
  /** 例年の同じ時期の1か所あたり（県全体。週報の本文に書かれている病気だけ） */
  usual?: number;
};
export type KansenWeek = {
  id: string;
  year: number;
  week: number;
  period: { start: string; end: string };
  /** 宮崎県が週報を出した日 */
  published: string;
  /** このHPを書き直した日（なければ published の翌日扱いにはせず、published を使う） */
  updated?: string;
  /** 週報のPDF */
  source: string;
  sentinels?: { ari?: number; pediatric?: number; base?: number };
  /** 表とグラフの並び（省略したら季節と流行の大きさで自動） */
  order?: string[];
  diseases: Record<string, KansenDiseaseWeek>;
  mycoplasma?: { pref: KansenNum; prefPrev?: KansenNum };
  /** 急性呼吸器感染症（ARI）は1週おくれで載る。week はその数字の週 */
  ari?: { week: number | null; pref: KansenNum; prefPrev?: KansenNum; city?: KansenNum };
  text?: { ja: Record<string, string>; en: Record<string, string> };
};

export type KansenDiseaseKey = "influenza" | "covid-19" | "gastroenteritis" | "rsv" | "strep-a" | "pcf";

export type KansenDiseaseInfo = {
  key: KansenDiseaseKey;
  ja: { name: string; short: string };
  en: { name: string; short: string };
  /** 届け出る医療機関の種類 */
  sentinel: "ari" | "pediatric";
  /** 注意報の目安（1か所あたり） */
  advisory?: number;
  /** 警報の目安（1か所あたり。警報の開始の基準値） */
  warning?: number;
  /** 警報が終わる目安（前の週まで警報の目安以上なら、これを下回るまで警報が続くものとして扱う） */
  warningEnd?: number;
  /** 流行入りの目安（インフルエンザの1人） */
  onset?: number;
  /** 病気の解説ページ（/diseases/〇〇） */
  diseaseSlugs: string[];
  /** 病気ごとの流行状況ページ（/kansen/〇〇）があれば */
  page?: string;
};

export const KANSEN_DISEASES: KansenDiseaseInfo[] = [
  {
    key: "influenza",
    ja: { name: "インフルエンザ", short: "インフルエンザ" },
    en: { name: "Influenza (flu)", short: "flu" },
    sentinel: "ari",
    advisory: 10,
    warning: 30,
    warningEnd: 10,
    onset: 1,
    diseaseSlugs: ["influenza"],
    page: "influenza",
  },
  {
    key: "covid-19",
    ja: { name: "新型コロナ（COVID-19）", short: "新型コロナ" },
    en: { name: "COVID-19", short: "COVID-19" },
    sentinel: "ari",
    diseaseSlugs: ["covid-19"],
    page: "covid-19",
  },
  {
    key: "gastroenteritis",
    ja: { name: "感染性胃腸炎（ノロウイルスなど）", short: "感染性胃腸炎" },
    en: { name: "Infectious gastroenteritis (norovirus, etc.)", short: "gastroenteritis" },
    sentinel: "pediatric",
    warning: 20,
    warningEnd: 12,
    diseaseSlugs: ["viral-gastroenteritis", "gastroenteritis"],
    page: "gastroenteritis",
  },
  {
    key: "rsv",
    ja: { name: "RSウイルス感染症", short: "RSウイルス" },
    en: { name: "RSV infection", short: "RSV" },
    sentinel: "pediatric",
    diseaseSlugs: ["rsv-infection"],
  },
  {
    key: "strep-a",
    ja: { name: "溶連菌（A群溶血性レンサ球菌咽頭炎）", short: "溶連菌" },
    en: { name: "Strep throat (group A strep)", short: "strep throat" },
    sentinel: "pediatric",
    warning: 8,
    warningEnd: 4,
    diseaseSlugs: ["streptococcal-pharyngitis"],
  },
  {
    key: "pcf",
    ja: { name: "プール熱（咽頭結膜熱）", short: "プール熱" },
    en: { name: "Pool fever (pharyngoconjunctival fever)", short: "pool fever" },
    sentinel: "pediatric",
    warning: 3,
    warningEnd: 1,
    diseaseSlugs: [],
    page: "pcf",
  },
];

export const getDiseaseInfo = (key: string) => KANSEN_DISEASES.find((d) => d.key === key);

/** 保健所の名前（週報の並び） */
export const AREAS: { key: string; ja: string; en: string }[] = [
  { key: "miyazakiCity", ja: "宮崎市", en: "Miyazaki City" },
  { key: "miyakonojo", ja: "都城", en: "Miyakonojo" },
  { key: "nobeoka", ja: "延岡", en: "Nobeoka" },
  { key: "nichinan", ja: "日南", en: "Nichinan" },
  { key: "kobayashi", ja: "小林", en: "Kobayashi" },
  { key: "takanabe", ja: "高鍋", en: "Takanabe" },
  { key: "takachiho", ja: "高千穂", en: "Takachiho" },
  { key: "hyuga", ja: "日向", en: "Hyuga" },
  { key: "chuo", ja: "中央", en: "Chuo" },
];

/** 病気ごとのページ（/kansen/〇〇）の題と、本文に入れる呼び方の揺れ */
export type KansenPage = {
  slug: string;
  disease: KansenDiseaseKey;
  ja: { title: string; h1: string; aliases: string; description: string };
  en: { title: string; h1: string; aliases: string; description: string };
};

export const KANSEN_PAGES: KansenPage[] = [
  {
    slug: "influenza",
    disease: "influenza",
    ja: {
      title: "宮崎市のインフルエンザ流行状況【毎週更新】今週の患者数と警報・注意報の目安",
      h1: "宮崎市のインフルエンザ流行状況【毎週更新】",
      aliases: "インフルエンザ（インフル）",
      description: "宮崎市と宮崎県全体のインフルエンザの発生状況を、宮崎県感染症週報の数字で毎週まとめています。",
    },
    en: {
      title: "Flu in Miyazaki City: weekly update on cases and alert levels",
      h1: "Flu (influenza) in Miyazaki City: weekly update",
      aliases: "influenza (flu)",
      description: "A weekly summary of flu in Miyazaki City and Miyazaki Prefecture, based on the prefecture's infectious disease weekly report.",
    },
  },
  {
    slug: "covid-19",
    disease: "covid-19",
    ja: {
      title: "宮崎市の新型コロナ（COVID-19）流行状況【毎週更新】今週の患者数",
      h1: "宮崎市の新型コロナ（COVID-19）流行状況【毎週更新】",
      aliases: "新型コロナ（コロナ・COVID-19）",
      description: "宮崎市と宮崎県全体の新型コロナ（コロナ・COVID-19）の発生状況を、宮崎県感染症週報の数字で毎週まとめています。",
    },
    en: {
      title: "COVID-19 in Miyazaki City: weekly update on cases",
      h1: "COVID-19 in Miyazaki City: weekly update",
      aliases: "COVID-19 (coronavirus)",
      description: "A weekly summary of COVID-19 in Miyazaki City and Miyazaki Prefecture, based on the prefecture's infectious disease weekly report.",
    },
  },
  {
    slug: "gastroenteritis",
    disease: "gastroenteritis",
    ja: {
      title: "宮崎市の感染性胃腸炎（ノロウイルスなど）流行状況【毎週更新】今週の患者数",
      h1: "宮崎市の感染性胃腸炎（ノロウイルスなど）流行状況【毎週更新】",
      aliases: "感染性胃腸炎（おなかの風邪・ノロウイルスなど）",
      description: "宮崎市と宮崎県全体の感染性胃腸炎（おなかの風邪・ノロウイルスなど）の発生状況を、宮崎県感染症週報の数字で毎週まとめています。",
    },
    en: {
      title: "Stomach bugs (infectious gastroenteritis) in Miyazaki City: weekly update",
      h1: "Infectious gastroenteritis (stomach bugs, norovirus, etc.) in Miyazaki City: weekly update",
      aliases: "infectious gastroenteritis (stomach bugs, norovirus, etc.)",
      description: "A weekly summary of infectious gastroenteritis in Miyazaki City and Miyazaki Prefecture, based on the prefecture's infectious disease weekly report.",
    },
  },
  // 2026-12-25 所長：宮崎市で警報の目安（3）を超えたので追加
  {
    slug: "pcf",
    disease: "pcf",
    ja: {
      title: "宮崎市のプール熱（咽頭結膜熱）流行状況【毎週更新】今週の患者数と警報の目安",
      h1: "宮崎市のプール熱（咽頭結膜熱）流行状況【毎週更新】",
      aliases: "プール熱（咽頭結膜熱・アデノウイルス）",
      description: "宮崎市と宮崎県全体のプール熱（咽頭結膜熱）の発生状況を、宮崎県感染症週報の数字で毎週まとめています。",
    },
    en: {
      title: "Pool fever (pharyngoconjunctival fever) in Miyazaki City: weekly update on cases and alert levels",
      h1: "Pool fever (pharyngoconjunctival fever) in Miyazaki City: weekly update",
      aliases: "pool fever (pharyngoconjunctival fever, adenovirus)",
      description: "A weekly summary of pool fever (pharyngoconjunctival fever) in Miyazaki City and Miyazaki Prefecture, based on the prefecture's infectious disease weekly report.",
    },
  },
];

export const getKansenPage = (slug: string) => KANSEN_PAGES.find((p) => p.slug === slug);

/** /kansen を作った日（構造化データの datePublished） */
export const KANSEN_PAGE_PUBLISHED = "2026-12-19";

/** 宮崎県感染症情報センター（週報の一覧） */
export const KANSEN_SOURCE_INDEX = "https://www.pref.miyazaki.lg.jp/contents/org/fukushi/eikanken/center/infectious/";

// ───────── 週のデータ ─────────

export const kansenWeeks: KansenWeek[] = KANSEN_WEEKS;
export const latestWeek = (): KansenWeek => kansenWeeks[kansenWeeks.length - 1];

/** 週の通し番号（週のはじめの日から。年をまたいでも並ぶように） */
function weekOrdinal(w: KansenWeek): number {
  return Math.round(Date.parse(`${w.period.start}T00:00:00Z`) / (7 * 86400000));
}

/** すぐ前の週（1週あいていたら undefined） */
export function previousWeek(w: KansenWeek): KansenWeek | undefined {
  const ord = weekOrdinal(w) - 1;
  return kansenWeeks.find((x) => weekOrdinal(x) === ord);
}

/** 直近 n 週（データのない週は week なし）。グラフと「数字で見る」の表に使う。start は週のはじめ（月曜）の日 */
export function recentWeeks(n = 12, end: KansenWeek = latestWeek()): { ord: number; start: string; week?: KansenWeek }[] {
  const base = Date.parse(`${end.period.start}T00:00:00Z`);
  const out: { ord: number; start: string; week?: KansenWeek }[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const t = base - i * 7 * 86400000;
    const ord = Math.round(t / (7 * 86400000));
    const week = kansenWeeks.find((x) => weekOrdinal(x) === ord);
    out.push({ ord, start: new Date(t).toISOString().slice(0, 10), week });
  }
  return out;
}

/** 今週より前の週（新しい順） */
export const pastWeeks = (): KansenWeek[] => kansenWeeks.slice(0, -1).reverse();

/** 前の週の宮崎市の数字（前の週の .json から） */
export function cityPrev(w: KansenWeek, key: string): KansenNum | undefined {
  return previousWeek(w)?.diseases[key]?.city;
}

// ───────── 判定 ─────────

export type Level = "warning" | "advisory" | null;

/** どこの数字か：宮崎市・県全体・保健所（areas のキー） */
export type Scope = "city" | "pref" | { area: string };

function valueAt(w: KansenWeek, key: string, scope: Scope): number | undefined {
  const d = w.diseases[key];
  if (!d) return undefined;
  if (scope === "city") return d.city?.perSite;
  if (scope === "pref") return d.pref?.perSite;
  return d.areas?.[scope.area];
}

/** 数字だけで見た目安（前の週を見ない） */
export function levelOf(info: KansenDiseaseInfo, v: number | undefined): Level {
  if (v === undefined) return null;
  if (info.warning !== undefined && v >= info.warning) return "warning";
  if (info.advisory !== undefined && v >= info.advisory) return "advisory";
  return null;
}

/**
 * その週の目安。警報は、一度目安以上になったら、終わりの目安（warningEnd）を下回るまで続くものとして扱う
 * （国の感染症発生動向調査の警報の考え方。clinical-advisor 2026-12-19）
 */
export function levelAt(info: KansenDiseaseInfo, w: KansenWeek, scope: Scope, depth = 0): Level {
  const v = valueAt(w, info.key, scope);
  if (v === undefined) return null;
  if (info.warning !== undefined && v >= info.warning) return "warning";
  if (info.warningEnd !== undefined && v >= info.warningEnd && depth < 30) {
    const prev = previousWeek(w);
    if (prev && levelAt(info, prev, scope, depth + 1) === "warning") return "warning";
  }
  if (info.advisory !== undefined && v >= info.advisory) return "advisory";
  return null;
}

/** 警報の目安を下回ったが、終わりの目安より上なので警報が続いている */
export function isWarningContinuing(info: KansenDiseaseInfo, w: KansenWeek, scope: Scope): boolean {
  const v = valueAt(w, info.key, scope);
  return v !== undefined && info.warning !== undefined && v < info.warning && levelAt(info, w, scope) === "warning";
}

/** few＝数が少なく、増えた・減ったと言えない */
export type Trend = "up" | "down" | "flat" | "few";

/**
 * 前の週との比べ。両週とも10件未満、または差が5件未満で1割以上動いて見えるときは「判断できない」（clinical-advisor）。
 * それ以外は、1割以上の増減を「増えた・減った」、それより小さいものを「ほぼ同じ」
 */
export function trendOf(cur?: KansenNum, prev?: KansenNum): Trend | null {
  if (!cur || !prev) return null;
  if (cur.count < 10 && prev.count < 10) return "few";
  let t: Trend = "flat";
  if (prev.perSite === 0) t = cur.perSite === 0 ? "flat" : "up";
  else {
    const r = cur.perSite / prev.perSite;
    if (r >= 1.1) t = "up";
    else if (r <= 0.9) t = "down";
  }
  // 差が5件未満なのに1割以上動いて見えるときは、増減とは言わない（数百件で差が数件のときは「ほぼ同じ」のまま）
  if (t !== "flat" && Math.abs(cur.count - prev.count) < 5) return "few";
  return t;
}

const LEVEL_RANK: Record<string, number> = { warning: 2, advisory: 1 };

/** 表・グラフの並び。インフルエンザの季節（10月〜4月）はインフルエンザを先頭に */
export function orderedDiseases(w: KansenWeek): KansenDiseaseInfo[] {
  const available = KANSEN_DISEASES.filter((d) => w.diseases[d.key]);
  if (w.order?.length) {
    const head = w.order.map((k) => available.find((d) => d.key === k)).filter((d): d is KansenDiseaseInfo => !!d);
    return [...head, ...available.filter((d) => !head.includes(d))];
  }
  const month = Number(w.period.end.slice(5, 7));
  const fluSeason = month >= 10 || month <= 4;
  const score = (d: KansenDiseaseInfo) => {
    const lv = levelAt(d, w, "city") ?? levelAt(d, w, "pref");
    return LEVEL_RANK[lv ?? ""] ?? 0;
  };
  const rest = available.filter((d) => !(fluSeason && d.key === "influenza"));
  const sorted = [...rest].sort((a, b) => score(b) - score(a));
  const flu = available.find((d) => d.key === "influenza");
  return fluSeason && flu ? [flu, ...sorted] : sorted;
}

// ───────── 文の部品 ─────────

export const fmt = (v: number) => v.toFixed(2);

export function dateLabel(iso: string, lang: Lang, withYear = true): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (lang === "en") {
    const month = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][m - 1];
    return withYear ? `${month} ${d}, ${y}` : `${month} ${d}`;
  }
  return withYear ? `${y}年${m}月${d}日` : `${m}月${d}日`;
}

/** 「12月7日〜13日」「11月30日〜12月6日」 */
export function periodLabel(w: KansenWeek, lang: Lang): string {
  const [, sm, sd] = w.period.start.split("-").map(Number);
  const [, em, ed] = w.period.end.split("-").map(Number);
  if (lang === "en") {
    const mon = (m: number) => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
    return sm === em ? `${mon(sm)} ${sd}–${ed}` : `${mon(sm)} ${sd}–${mon(em)} ${ed}`;
  }
  return sm === em ? `${sm}月${sd}日〜${ed}日` : `${sm}月${sd}日〜${em}月${ed}日`;
}

export const updatedOf = (w: KansenWeek) => w.updated ?? w.published;

export function weekLabel(w: KansenWeek, lang: Lang): string {
  return lang === "en" ? `Week ${w.week}` : `第${w.week}週`;
}

/** 「宮崎県感染症週報 第50号（12月7日〜13日）」 */
export function issueLabel(w: KansenWeek, lang: Lang): string {
  return lang === "en"
    ? `Miyazaki Prefecture Infectious Disease Weekly Report, No. ${w.week} (${periodLabel(w, lang)})`
    : `宮崎県感染症週報 第${w.week}号（${periodLabel(w, lang)}）`;
}

function ratioText(cur: number, base: number): string {
  return (cur / base).toFixed(1);
}

/** 流行していない時期にも出す一文（clinical-advisor 2026-12-19） */
export const LEAD_NOTE = {
  ja: "少ない時期でもかかることはあります。症状があるときは、このページの「受診の目安」をご覧ください。",
  en: "You can still catch it when numbers are low. If you have symptoms, see \"When to see a doctor\" on this page.",
} as const;

/** このページの立場（marketing-advisor 2026-12-19。更新日の近くと出典の欄に出す） */
export const KANSEN_DISCLAIMER = {
  ja: "このページは、木花のむら診療所が宮崎県感染症週報の数字をまとめたもので、宮崎市・宮崎県の公式ページではありません。一般的な情報で、診断を行うものではありません。",
  en: "This page is Kibana Nomura Clinic's summary of figures from the Miyazaki Prefecture Infectious Disease Weekly Report. It is not an official page of Miyazaki City or Miyazaki Prefecture. It is general information and does not provide a diagnosis.",
} as const;

/**
 * 最初の2行（検索やAIの概要にそのまま拾われるように、問いへの答えを先に書く）。
 * 1行目：宮崎市の今の状態、2行目：県全体と前の週・例年との比べ。
 * 目安の数字には出どころ（県の週報に載っている参考値）を必ず添える（marketing-advisor）。
 * 新型コロナ・RSウイルスなど目安のない病気は「少ない」と言い切らず、数字と比べだけを書く（clinical-advisor）
 */
export function leadLines(info: KansenDiseaseInfo, w: KansenWeek, lang: Lang, withDate = true): [string, string] {
  const d = w.diseases[info.key];
  const city = d?.city;
  const pref = d?.pref;
  const usual = d?.usual;
  const date = dateLabel(updatedOf(w), lang, false);
  const name = info[lang].name;
  let line1: string;
  if (!city) {
    line1 = lang === "en" ? `There are no Miyazaki City figures for ${name} this week.` : `今週は、宮崎市の${name}の数字がありません。`;
  } else {
    const v = city.perSite;
    const lv = levelAt(info, w, "city");
    const continuing = isWarningContinuing(info, w, "city");
    if (lang === "en") {
      const head = withDate ? `Updated ${date}: ` : "";
      const pw = `the warning reference value listed in the prefecture's weekly report (${info.warning})`;
      const pa = `the advisory reference value listed in the prefecture's weekly report (${info.advisory})`;
      if (lv === "warning" && continuing) {
        line1 = `${head}${name} in Miyazaki City is at ${fmt(v)} per reporting site. It has fallen below ${pw} but is still above the level (${info.warningEnd}) at which a warning is considered to continue under the national surveillance standard.`;
      } else if (lv === "warning") {
        line1 = `${head}${name} is spreading in Miyazaki City. It is at ${fmt(v)} per reporting site, ${v > info.warning! ? "above" : "at"} ${pw}.`;
      } else if (lv === "advisory") {
        line1 = `${head}${name} is spreading in Miyazaki City. It is at ${fmt(v)} per reporting site, above ${pa}.`;
      } else if (info.onset !== undefined && v >= info.onset) {
        line1 = `${head}${name} in Miyazaki City is at ${fmt(v)} per reporting site: above the level used to mark the start of the flu season (${info.onset}), and below the advisory reference value (${info.advisory}).`;
      } else if (info.onset !== undefined) {
        line1 = `${head}${name} in Miyazaki City is below the level used to mark the start of the flu season (${info.onset}) (${fmt(v)} per reporting site).`;
      } else if (info.warning !== undefined) {
        line1 = `${head}${name} in Miyazaki City is at ${fmt(v)} per reporting site, below ${pw}.`;
      } else {
        line1 = `${head}${name} in Miyazaki City is at ${fmt(v)} per reporting site (${city.count} cases).`;
        if (usual && pref) line1 += ` Prefecture-wide it is about ${ratioText(pref.perSite, usual)} times the usual level for this time of year.`;
      }
    } else {
      const head = withDate ? `${date}更新：` : "";
      const pw = `県の週報に載っている警報の参考値（${info.warning}人）`;
      const pa = `県の週報に載っている注意報の参考値（${info.advisory}人）`;
      if (lv === "warning" && continuing) {
        line1 = `${head}宮崎市の${name}は1か所あたり${fmt(v)}人で、${pw}は下回りましたが、国の基準で警報が続いているとみなす目安（${info.warningEnd}人）より上です。`;
      } else if (lv === "warning") {
        line1 = `${head}宮崎市では今、${name}が流行しています。1か所あたり${fmt(v)}人で、${pw}${v > info.warning! ? "を超えています" : "に達しています"}。`;
      } else if (lv === "advisory") {
        line1 = `${head}宮崎市では今、${name}が流行しています。1か所あたり${fmt(v)}人で、${pa}を超えています。`;
      } else if (info.onset !== undefined && v >= info.onset) {
        line1 = `${head}宮崎市の${name}は1か所あたり${fmt(v)}人で、流行入りの目安（${info.onset}人）を超えていて、注意報の参考値（${info.advisory}人）より下です。`;
      } else if (info.onset !== undefined) {
        line1 = `${head}宮崎市の${name}は、流行入りの目安（${info.onset}人）を下回っています（1か所あたり${fmt(v)}人）。`;
      } else if (info.warning !== undefined) {
        line1 = `${head}宮崎市の${name}は1か所あたり${fmt(v)}人で、${pw}より下です。`;
      } else {
        line1 = `${head}宮崎市の${name}は、1か所あたり${fmt(v)}人（${city.count}人）でした。`;
        if (usual && pref) line1 += `県全体は例年の同じ時期の約${ratioText(pref.perSite, usual)}倍です。`;
      }
    }
  }
  let line2 = "";
  if (pref) {
    const prev = d?.prefPrev;
    const tr = trendOf(pref, prev);
    const showUsual = usual && (info.warning !== undefined || info.onset !== undefined);
    if (lang === "en") {
      if (prev && tr === "few") {
        line2 = `Prefecture-wide it is ${fmt(pref.perSite)} (previous week ${fmt(prev.perSite)}); the numbers are too small to say whether it is rising or falling.`;
      } else if (prev && tr) {
        const t = tr === "up" ? "up from" : tr === "down" ? "down from" : "about the same as";
        line2 = `Prefecture-wide it is ${fmt(pref.perSite)}, ${t} ${fmt(prev.perSite)} the week before.`;
      } else {
        line2 = `Prefecture-wide it is ${fmt(pref.perSite)}.`;
      }
      if (showUsual) line2 += ` That is about ${ratioText(pref.perSite, usual!)} times the usual level for this time of year.`;
    } else {
      if (prev && tr === "few") {
        line2 = `県全体は1か所あたり${fmt(pref.perSite)}人です（前の週 ${fmt(prev.perSite)}人。数が少ないため、増えた・減ったは判断できません）。`;
      } else if (prev && tr) {
        const t = tr === "up" ? "より増えています" : tr === "down" ? "より減っています" : "とほぼ同じです";
        line2 = `県全体は1か所あたり${fmt(pref.perSite)}人で、前の週（${fmt(prev.perSite)}人）${t}。`;
      } else {
        line2 = `県全体は1か所あたり${fmt(pref.perSite)}人です。`;
      }
      if (showUsual) line2 += `例年の同じ時期の約${ratioText(pref.perSite, usual!)}倍です。`;
    }
  }
  return [line1, line2];
}

/** 宮崎市以外の保健所のうち、警報の目安以上のところ（例：「日向（27.00人）・小林（20.00人）」） */
export function areasAtLevel(info: KansenDiseaseInfo, w: KansenWeek, lang: Lang): string {
  const areas = w.diseases[info.key]?.areas ?? {};
  const hits = AREAS.filter((a) => a.key !== "miyazakiCity" && areas[a.key] !== undefined && levelAt(info, w, { area: a.key }) === "warning");
  return hits.map((a) => (lang === "en" ? `${a.en} (${fmt(areas[a.key])})` : `${a.ja}（${fmt(areas[a.key])}人）`)).join(lang === "en" ? ", " : "・");
}

// ───────── 受診の目安（clinical-advisor 2026-12-19 の指摘で3段に） ─────────

export type VisitTier = { label: string; tone: "emergency" | "now" | "soon"; items: string[] };

/** 市の救急医療のページ（patient-links.ts と同じ） */
const EMERGENCY_CITY_URL = "https://www.city.miyazaki.miyazaki.jp/health/disease/486.html";

export const VISIT_GUIDE: Record<
  Lang,
  { heading: string; tiers: VisitTier[]; night: string; nightLink: { href: string; label: string }; child: string; clinic: string }
> = {
  ja: {
    heading: "受診の目安",
    tiers: [
      {
        label: "迷わず119番",
        tone: "emergency",
        items: [
          "けいれんが5分以上続く",
          "けいれんが止まっても、意識が戻らない",
          "呼びかけに反応しない",
          "くちびるや顔が紫色・土気色になっている",
          "息が苦しくて話せない、横になれない",
        ],
      },
      {
        label: "すぐに受診（夜間・休日でも）",
        tone: "now",
        items: [
          "生後3か月未満の赤ちゃんで、38℃以上の熱がある",
          "息が速い、肩で息をする、胸やのどがペコペコへこむ",
          "ぐったりして反応がにぶい、意味の通らないことを言う",
          "初めてのけいれん（止まったあとも含む）",
          "水分がほとんどとれず、おしっこが出ない",
          "緑色の液を吐く、便に血がまじる",
          "間をおいて激しく泣く・痛がる、いちごジャムのような便が出る（腸重積のことがあります）",
          "ご高齢の方が、いつもとちがってぼんやりしている",
        ],
      },
      {
        label: "早めに受診（翌日・診療時間内に）",
        tone: "soon",
        items: [
          "熱が下がったあと、また上がってきた",
          "せきが2週間以上続く",
          "食欲がなく、水分が少なめ（ご高齢の方で食欲がないときも）",
        ],
      },
    ],
    night:
      "夜間に受診先に迷ったときは、宮崎市夜間急病センター（大人も子どもも。毎日19時〜翌7時。内科・外科 0985-77-9915／小児科 0985-29-0119。事前に電話を）があります。休日の昼は休日当番医へ。最新の診療時間は宮崎市のページでご確認ください。",
    nightLink: { href: EMERGENCY_CITY_URL, label: "宮崎市の救急医療体制（宮崎市）" },
    child: "お子さんのことは、＃8000（子ども救急医療電話相談。子ども用の相談窓口）でも相談できます。",
    clinic: "当診療所は2027年10月1日 開所予定で、今は診療を行っていません。気になる症状があるときは、かかりつけ医などにご相談ください。",
  },
  en: {
    heading: "When to see a doctor",
    tiers: [
      {
        label: "Call 119 right away",
        tone: "emergency",
        items: [
          "A seizure lasting more than five minutes",
          "Not regaining consciousness after a seizure stops",
          "Not responding when spoken to",
          "Lips or face turning purple or grayish",
          "Too short of breath to talk or lie down",
        ],
      },
      {
        label: "See a doctor now (even at night or on holidays)",
        tone: "now",
        items: [
          "A baby under 3 months old with a fever of 38°C or higher",
          "Fast breathing, breathing with the shoulders, or the chest or throat sinking in with each breath",
          "Limp and slow to respond, or saying things that don't make sense",
          "A first-ever seizure (even if it has stopped)",
          "Hardly able to drink and not urinating",
          "Vomiting green fluid, or blood in the stool",
          "Crying or in severe pain on and off, or stool that looks like strawberry jam (possible intussusception)",
          "An older adult who is unusually drowsy or confused",
        ],
      },
      {
        label: "See a doctor soon (next day, during clinic hours)",
        tone: "soon",
        items: [
          "A fever that comes back after it had gone down",
          "A cough lasting two weeks or more",
          "Poor appetite and drinking less (including older adults who have lost their appetite)",
        ],
      },
    ],
    night:
      "If you're unsure where to go at night, the Miyazaki City Night Emergency Center sees adults and children (daily 7 PM–7 AM; internal medicine & surgery 0985-77-9915 / pediatrics 0985-29-0119; please call first). On weekend and holiday daytimes, go to the holiday duty doctor. Check the latest hours on Miyazaki City's page.",
    nightLink: { href: EMERGENCY_CITY_URL, label: "Miyazaki City emergency medical system (Miyazaki City)" },
    child: "For children, you can also call #8000 (the children's emergency phone consultation; for children only).",
    clinic: "Our clinic is scheduled to open on October 1, 2027, and is not seeing patients yet. If you're worried about symptoms, please talk with your family doctor.",
  },
};

// ───────── よくある質問（数字の入る答えは週のデータから作る） ─────────

export type KansenFaq = { q: string; a: string; href?: string; linkLabel?: string };

function sentinelSentence(w: KansenWeek, lang: Lang): string {
  const s = w.sentinels ?? {};
  if (lang === "en") {
    return `Flu and COVID-19 are reported by ${s.ari ? `${s.ari} ` : ""}designated clinics in the prefecture, illnesses common in children (gastroenteritis, RSV, strep throat, pool fever) by ${s.pediatric ? `${s.pediatric} ` : ""}pediatric clinics, and mycoplasma pneumonia by ${s.base ? `${s.base} ` : ""}larger core hospitals. Because the type of reporting site differs, figures for illnesses reported by different types of sites can't be compared directly.`;
  }
  return `インフルエンザと新型コロナは県内${s.ari ? `${s.ari}か所の` : "の決められた"}医療機関、子どもに多い病気（感染性胃腸炎・RSウイルス・溶連菌・プール熱）は小児科${s.pediatric ? `の${s.pediatric}か所` : ""}、マイコプラズマ肺炎は比較的大きな病院${s.base ? `の${s.base}か所` : ""}から届け出があります。届け出る医療機関の種類がちがうため、種類のちがう病気どうしの数字は、そのまま比べられません。`;
}

function perSiteFaq(w: KansenWeek, lang: Lang): KansenFaq {
  return lang === "en"
    ? {
        q: 'What does "per reporting site" mean?',
        a: `It is the number of people newly diagnosed that week and reported by the clinics the prefecture has designated (sentinel sites), averaged per site. It is not the total number of people who are ill, but it shows whether an illness is rising or falling. ${sentinelSentence(w, lang)}`,
      }
    : {
        q: "「1か所あたりの届け出の平均」とは何ですか？",
        a: `宮崎県が決めた医療機関（定点）から、その週に新しく診断されて届け出があった患者さんの数を、1か所あたりの平均にした数字です。かかった人全員の数ではありませんが、増えているか減っているかの目安になります。${sentinelSentence(w, lang)}`,
      };
}

/** 目安の出どころ（clinical-advisor C5：国の基準値と、県の週報の載せ方を分けて書く） */
export const LEVEL_ORIGIN = {
  ja: "注意報・警報の目安は、国の感染症発生動向調査で使われてきた基準値です（宮崎県の週報も、令和6年度まで運用した参考値として一部を載せています）。",
  en: "The advisory and warning levels are the reference values long used in Japan's national infectious disease surveillance (the Miyazaki Prefecture weekly report also lists some of them as reference values used up to fiscal 2024).",
} as const;

function levelFaq(lang: Lang): KansenFaq {
  return lang === "en"
    ? {
        q: "What are the advisory and warning levels?",
        a: `When the number per reporting site passes a set level, it suggests a large outbreak is happening or may be coming. ${LEVEL_ORIGIN.en} Flu: advisory 10, warning 30; gastroenteritis: warning 20; strep throat: warning 8; pool fever: warning 3. Once the warning level is passed, this page marks it as “Warning continuing” until the figure falls below the level for ending it (flu 10, gastroenteritis 12, strep throat 4, pool fever 1). The marks on this page compare the figures with those values; they do not mean the prefecture has issued a warning.`,
      }
    : {
        q: "警報・注意報の目安とは何ですか？",
        a: `1か所あたりの数が決められた目安を超えると、大きな流行が起きている、またはこれから起きるおそれがあるという目安です。${LEVEL_ORIGIN.ja}インフルエンザは注意報10人・警報30人、感染性胃腸炎は警報20人、溶連菌は警報8人、プール熱は警報3人です。警報の目安を一度超えたあとは、終わりの目安（インフルエンザ10人、感染性胃腸炎12人、溶連菌4人、プール熱1人）を下回るまで、「警報が続いている」の印を付けています。このページの印は、その値と比べたもので、県が警報や注意報を出したという意味ではありません。`,
      };
}

function schoolFaq(lang: Lang, key?: KansenDiseaseKey): KansenFaq {
  if (lang === "en") {
    const flu = "flu: until 5 days have passed since symptoms began and 2 days (3 days for preschool children) since the fever went down";
    const covid = "COVID-19: until 5 days have passed since symptoms began and 1 day since symptoms improved";
    const pcf = "pool fever: until 2 days have passed after the main symptoms are gone";
    const third =
      "Infectious gastroenteritis and strep throat have no fixed number of days; children return once a doctor judges there is no longer a risk of spreading it. For strep throat, returning is generally considered fine once 24 hours have passed after starting antibiotics and the child feels well overall (guidance from the Japan Society of School Health).";
    const days =
      key === "influenza" ? `For ${flu}.` : key === "covid-19" ? `For ${covid}.` : key === "pcf" ? `For ${pcf}.` : key === "gastroenteritis" ? "" : `For ${flu}; for ${covid}; for ${pcf}.`;
    return {
      q: "How many days should a child stay home from school or nursery?",
      a: `Schools follow the School Health and Safety Act Enforcement Regulations, and nurseries follow the government's infection control guidelines for nursery schools. ${days ? `${days} The day symptoms began, the day the fever went down and the day symptoms went away all count as day 0. ` : ""}${key === "gastroenteritis" ? "Infectious gastroenteritis has no fixed number of days; children return once a doctor judges there is no longer a risk of spreading it." : key ? "" : third} The final decision follows your school or nursery's rules.`,
      href: "/school-attendance",
      linkLabel: "School infectious diseases and days off",
    };
  }
  const flu = "インフルエンザは「発症した後5日を経過し、かつ、解熱した後2日（幼児は3日）を経過するまで」";
  const covid = "新型コロナは「発症した後5日を経過し、かつ、症状が軽快した後1日を経過するまで」";
  const pcf = "プール熱は「主な症状が消えた後2日を経過するまで」";
  const third =
    "感染性胃腸炎や溶連菌は、日数が決まっておらず、「医師が感染のおそれがないと認めるまで」が目安です。溶連菌は、抗菌薬を飲み始めて24時間たち、全身の具合がよければ登校の目安とされています（学校保健会の指針）。";
  const days =
    key === "influenza" ? `${flu}が` : key === "covid-19" ? `${covid}が` : key === "pcf" ? `${pcf}が` : key === "gastroenteritis" ? "" : `${flu}、${covid}、${pcf}が`;
  return {
    q: "学校や保育園は何日休みますか？",
    a: `学校は学校保健安全法施行規則、保育園は「保育所における感染症対策ガイドライン」によります。${days ? `${days}出席停止の目安で、発症した日・熱が下がった日・症状が消えた日は、いずれも0日目と数えます。` : ""}${key === "gastroenteritis" ? "感染性胃腸炎は日数が決まっておらず、「医師が感染のおそれがないと認めるまで」が目安です。" : key ? "" : third}最終的には、学校・園の決まりに従ってください。`,
    href: "/school-attendance",
    linkLabel: "学校感染症と出席停止期間の基準",
  };
}

function clinicFaq(lang: Lang): KansenFaq {
  return lang === "en"
    ? {
        q: "Can I be seen at Kibana Nomura Clinic now?",
        a: `Our clinic is scheduled to open on October 1, 2027, and is not seeing patients yet. If you have symptoms, please talk with your family doctor. ${VISIT_GUIDE.en.night} ${VISIT_GUIDE.en.child}`,
      }
    : {
        q: "木花のむら診療所で、今みてもらえますか？",
        a: `当診療所は2027年10月1日 開所予定で、今は診療を行っていません。気になる症状があるときは、かかりつけ医などにご相談ください。${VISIT_GUIDE.ja.night}${VISIT_GUIDE.ja.child}`,
      };
}

function statusFaq(info: KansenDiseaseInfo, w: KansenWeek, lang: Lang, alias?: string): KansenFaq {
  const [l1, l2] = leadLines(info, w, lang);
  const extra = info.key === "gastroenteritis" || info.key === "influenza" ? areasAtLevel(info, w, lang) : "";
  const area =
    extra && lang === "ja"
      ? `宮崎市のほかでは、${extra}が警報の目安以上です。`
      : extra
        ? ` Elsewhere in the prefecture, ${extra} ${extra.includes(",") ? "are" : "is"} at or above the warning level.`
        : "";
  return {
    q: lang === "en" ? `Is ${alias ?? info.en.short} spreading in Miyazaki City right now?` : `今、宮崎市で${alias ?? info.ja.short}は流行っていますか？`,
    a:
      lang === "en"
        ? `${l1} ${l2}${area} ${LEAD_NOTE.en} (${issueLabel(w, lang)})`
        : `${l1}${l2}${area}${LEAD_NOTE.ja}（${issueLabel(w, lang)}）`,
  };
}

function visitFaq(lang: Lang): KansenFaq {
  const g = VISIT_GUIDE[lang];
  if (lang === "en") {
    return {
      q: "When should I see a doctor?",
      a: `${g.tiers.map((t) => `${t.label}: ${t.items.join("; ")}.`).join(" ")} ${g.night} ${g.child}`,
    };
  }
  return {
    q: "どんなときに受診したらいいですか？",
    a: `${g.tiers.map((t) => `【${t.label}】${t.items.join("／")}。`).join("")}${g.night}${g.child}`,
  };
}

/** /kansen のよくある質問 */
export function hubFaqs(w: KansenWeek, lang: Lang): KansenFaq[] {
  const flu = getDiseaseInfo("influenza")!;
  const update: KansenFaq =
    lang === "en"
      ? {
          q: "When are the figures updated?",
          a: "The Miyazaki Prefecture infectious disease weekly report is usually published around Thursday with the previous week's (Monday to Sunday) figures. We rewrite this page around Friday each week based on those figures (this may change around holidays). You can also check the official figures on the prefecture's website.",
        }
      : {
          q: "数字はいつ更新されますか？",
          a: "宮崎県の感染症週報は、ふだん毎週木曜ごろに、前の週（月曜〜日曜）の数字が出ます。このページは、その数字をもとに毎週金曜ごろ書き直しています（年末年始などは変わることがあります）。公式の数字は、宮崎県のページでもご確認いただけます。",
        };
  return [statusFaq(flu, w, lang), perSiteFaq(w, lang), levelFaq(lang), schoolFaq(lang), visitFaq(lang), update, clinicFaq(lang)];
}

/** /kansen/〇〇 のよくある質問 */
export function diseaseFaqs(page: KansenPage, w: KansenWeek, lang: Lang): KansenFaq[] {
  const info = getDiseaseInfo(page.disease)!;
  const out: KansenFaq[] = [];
  if (page.disease === "covid-19") {
    out.push(statusFaq(info, w, lang, lang === "en" ? "COVID-19" : "新型コロナ（コロナ）"));
    out.push(
      lang === "en"
        ? {
            q: "Where do the COVID-19 figures come from?",
            a: `Since COVID-19 moved to Category 5 in May 2023, it is counted by the same designated clinics as flu, not by counting every case. ${w.sentinels?.ari ? `In the prefecture, ${w.sentinels.ari} clinics report.` : ""} Because flu and COVID-19 are reported by the same type of site, you can look at the direction of their rises and falls side by side, but the sizes of the numbers can't be compared directly.`,
          }
        : {
            q: "新型コロナの数字は、どこから届け出があったものですか？",
            a: `新型コロナは、2023年5月に5類感染症になってから、かかった人全員ではなく、インフルエンザと同じ決められた医療機関（定点）からの届け出で数えています。${w.sentinels?.ari ? `宮崎県では${w.sentinels.ari}か所です。` : ""}インフルエンザと同じ種類の定点なので、増え方・減り方の向きは並べて見られますが、数の大きさはそのまま比べられません。`,
          },
    );
  } else if (page.disease === "gastroenteritis") {
    out.push(statusFaq(info, w, lang, lang === "en" ? "infectious gastroenteritis (norovirus, etc.)" : "感染性胃腸炎（ノロウイルスなど）"));
    out.push(
      lang === "en"
        ? {
            q: "Do these figures show how many norovirus cases there are?",
            a: "No. These are figures for infectious gastroenteritis as a whole, and they do not show the number for each cause, such as norovirus or rotavirus. They are reported only by pediatric clinics, so the situation among adults or in care homes for older people does not show up in them. In winter, viruses such as norovirus are a common cause.",
          }
        : {
            q: "ノロウイルスにかかった人の数は分かりますか？",
            a: "この数字は感染性胃腸炎（おなかの風邪）全体の数で、ノロウイルスやロタウイルスなど、原因ごとの数は分かりません。また、小児科の定点からの届け出だけなので、大人や高齢者施設の状況は表れません。冬は、ノロウイルスなどのウイルスが原因のことが多いとされています。",
          },
    );
  } else {
    out.push(statusFaq(info, w, lang));
    const areas = w.diseases[info.key]?.areas;
    if (areas) {
      const list = AREAS.map((a) => (lang === "en" ? `${a.en} ${fmt(areas[a.key] ?? 0)}` : `${a.ja} ${fmt(areas[a.key] ?? 0)}人`)).join(lang === "en" ? ", " : "、");
      out.push(
        lang === "en"
          ? {
              q: "What are the figures for each area of the prefecture?",
              a: `Per reporting site, by public health center area: ${list}. In areas with only one reporting site, the figure is a single clinic's count and can swing widely. (${issueLabel(w, lang)})`,
            }
          : {
              q: "宮崎県内の地域ごとの数は？",
              a: `保健所ごとの1か所あたりの数は、${list}です。定点が1か所の地域は、1つの医療機関の数なので大きく振れます（${issueLabel(w, lang)}）。`,
            },
      );
    }
  }
  out.push(perSiteFaq(w, lang));
  out.push(schoolFaq(lang, page.disease));
  out.push(clinicFaq(lang));
  return out;
}

/** トップの帯・キバナビ用の1行 */
export function topLine(w: KansenWeek, lang: Lang): string {
  const top = orderedDiseases(w)[0];
  return top ? leadLines(top, w, lang, false)[0] : "";
}
