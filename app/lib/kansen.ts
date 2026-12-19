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
  /** 目安のない病気で「今は少ない」と書く境目（所長・clinical-advisor の確認待ち） */
  lowBelow?: number;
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
    lowBelow: 1,
    diseaseSlugs: ["influenza"],
    page: "influenza",
  },
  {
    key: "covid-19",
    ja: { name: "新型コロナ（COVID-19）", short: "新型コロナ" },
    en: { name: "COVID-19", short: "COVID-19" },
    sentinel: "ari",
    lowBelow: 1,
    diseaseSlugs: ["covid-19"],
    page: "covid-19",
  },
  {
    key: "gastroenteritis",
    ja: { name: "感染性胃腸炎（ノロウイルスなど）", short: "感染性胃腸炎" },
    en: { name: "Infectious gastroenteritis (norovirus, etc.)", short: "gastroenteritis" },
    sentinel: "pediatric",
    warning: 20,
    diseaseSlugs: ["viral-gastroenteritis", "gastroenteritis"],
    page: "gastroenteritis",
  },
  {
    key: "rsv",
    ja: { name: "RSウイルス感染症", short: "RSウイルス" },
    en: { name: "RSV infection", short: "RSV" },
    sentinel: "pediatric",
    lowBelow: 1,
    diseaseSlugs: ["rsv-infection"],
  },
  {
    key: "strep-a",
    ja: { name: "溶連菌（A群溶血性レンサ球菌咽頭炎）", short: "溶連菌" },
    en: { name: "Strep throat (group A strep)", short: "strep throat" },
    sentinel: "pediatric",
    warning: 8,
    diseaseSlugs: ["streptococcal-pharyngitis"],
  },
  {
    key: "pcf",
    ja: { name: "プール熱（咽頭結膜熱）", short: "プール熱" },
    en: { name: "Pool fever (pharyngoconjunctival fever)", short: "pool fever" },
    sentinel: "pediatric",
    warning: 3,
    diseaseSlugs: [],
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

export function levelOf(info: KansenDiseaseInfo, v: number | undefined): Level {
  if (v === undefined) return null;
  if (info.warning !== undefined && v >= info.warning) return "warning";
  if (info.advisory !== undefined && v >= info.advisory) return "advisory";
  return null;
}

export type Trend = "up" | "down" | "flat";

/** 前の週との比べ（1割以上の増減を「増えた・減った」、それより小さいものを「ほぼ同じ」） */
export function trendOf(cur?: KansenNum, prev?: KansenNum): Trend | null {
  if (!cur || !prev) return null;
  if (prev.perSite === 0) return cur.perSite === 0 ? "flat" : "up";
  const r = cur.perSite / prev.perSite;
  if (r >= 1.1) return "up";
  if (r <= 0.9) return "down";
  return "flat";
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
    const lv = levelOf(d, w.diseases[d.key]?.city?.perSite) ?? levelOf(d, w.diseases[d.key]?.pref?.perSite);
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

/**
 * 最初の2行（検索やAIの概要にそのまま拾われるように、問いへの答えを先に書く）。
 * 1行目：宮崎市の今の状態、2行目：県全体と前の週・例年との比べ
 */
export function leadLines(info: KansenDiseaseInfo, w: KansenWeek, lang: Lang, withDate = true): [string, string] {
  const d = w.diseases[info.key];
  const city = d?.city;
  const pref = d?.pref;
  const date = dateLabel(updatedOf(w), lang, false);
  const name = info[lang].name;
  let line1: string;
  if (!city) {
    line1 = lang === "en" ? `There are no Miyazaki City figures for ${name} this week.` : `今週は、宮崎市の${name}の数字がありません。`;
  } else {
    const v = city.perSite;
    const lv = levelOf(info, v);
    if (lang === "en") {
      const head = withDate ? `Updated ${date}: ` : "";
      if (lv === "warning") {
        line1 = `${head}${name} is spreading in Miyazaki City. It is at ${fmt(v)} per reporting site, ${v > info.warning! ? "above" : "at"} the warning level (${info.warning}).`;
      } else if (lv === "advisory") {
        line1 = `${head}${name} is spreading in Miyazaki City. It is at ${fmt(v)} per reporting site, above the advisory level (${info.advisory}).`;
      } else if (info.lowBelow !== undefined && v < info.lowBelow) {
        line1 = `${head}${name} is low in Miyazaki City right now (${fmt(v)} per reporting site).`;
      } else if (info.advisory !== undefined || info.warning !== undefined) {
        const t = info.advisory ?? info.warning!;
        line1 = `${head}${name} in Miyazaki City is at ${fmt(v)} per reporting site, below the ${info.advisory !== undefined ? "advisory" : "warning"} level (${t}).`;
      } else {
        line1 = `${head}${name} in Miyazaki City is at ${fmt(v)} per reporting site (${city.count} cases).`;
      }
    } else {
      const head = withDate ? `${date}更新：` : "";
      if (lv === "warning") {
        line1 = `${head}宮崎市では今、${name}が流行しています。1か所あたり${fmt(v)}人で、警報の目安（${info.warning}人）${v > info.warning! ? "を超えています" : "に達しています"}。`;
      } else if (lv === "advisory") {
        line1 = `${head}宮崎市では今、${name}が流行しています。1か所あたり${fmt(v)}人で、注意報の目安（${info.advisory}人）を超えています。`;
      } else if (info.lowBelow !== undefined && v < info.lowBelow) {
        line1 = `${head}宮崎市の${name}は、今は少ない状態です（1か所あたり${fmt(v)}人）。`;
      } else if (info.advisory !== undefined || info.warning !== undefined) {
        const t = info.advisory ?? info.warning!;
        line1 = `${head}宮崎市の${name}は1か所あたり${fmt(v)}人で、${info.advisory !== undefined ? "注意報" : "警報"}の目安（${t}人）より少ない状態です。`;
      } else {
        line1 = `${head}宮崎市の${name}は、1か所あたり${fmt(v)}人（${city.count}人）でした。`;
      }
    }
  }
  let line2 = "";
  if (pref) {
    const tr = trendOf(pref, d?.prefPrev);
    const usual = d?.usual;
    if (lang === "en") {
      const trend =
        tr === "up" ? "up from" : tr === "down" ? "down from" : tr === "flat" ? "about the same as" : "";
      line2 = `Prefecture-wide it is ${fmt(pref.perSite)}${trend && d?.prefPrev ? `, ${trend} ${fmt(d.prefPrev.perSite)} the week before` : ""}.`;
      if (usual) line2 += ` That is about ${ratioText(pref.perSite, usual)} times the usual level for this time of year.`;
    } else {
      const trend = tr === "up" ? "より増えています" : tr === "down" ? "より減っています" : tr === "flat" ? "とほぼ同じです" : "";
      line2 =
        trend && d?.prefPrev
          ? `県全体は1か所あたり${fmt(pref.perSite)}人で、前の週（${fmt(d.prefPrev.perSite)}人）${trend}。`
          : `県全体は1か所あたり${fmt(pref.perSite)}人です。`;
      if (usual) line2 += `例年の同じ時期の約${ratioText(pref.perSite, usual)}倍です。`;
    }
  }
  return [line1, line2];
}

/** 宮崎市以外の保健所のうち、警報の目安以上のところ（例：「日向（27.00人）・小林（20.00人）」） */
export function areasAtLevel(info: KansenDiseaseInfo, w: KansenWeek, lang: Lang): string {
  const areas = w.diseases[info.key]?.areas ?? {};
  const hits = AREAS.filter((a) => a.key !== "miyazakiCity" && levelOf(info, areas[a.key]) === "warning");
  return hits.map((a) => (lang === "en" ? `${a.en} (${fmt(areas[a.key])})` : `${a.ja}（${fmt(areas[a.key])}人）`)).join(lang === "en" ? ", " : "・");
}

// ───────── 受診の目安（clinical-advisor の確認を通す。2026-12 の続報で使っていた文と同じ） ─────────

export const VISIT_GUIDE = {
  ja: {
    heading: "受診の目安",
    soon: [
      "息が苦しい、ぐったりして呼びかけへの反応がにぶい",
      "水分がとれない、おしっこが半日以上出ない",
      "熱が下がったあと、また上がってきた",
      "小さなお子さんで、けいれんした、意味の通らないことを言う",
      "せきが2週間以上続く",
    ],
    soonLead: "次のようなときは、様子を見すぎずに早めに受診してください。",
    emergency: "けいれんが5分以上続く、呼びかけに反応しない、くちびるが紫色になっているときは、迷わず119番に電話してください。",
    phone: "夜間や休日にお子さんのことで迷ったときは、こども医療でんわ相談（＃8000）もあります。",
    clinic: "当診療所は2027年10月1日 開所予定で、今は診療を行っていません。気になる症状があるときは、かかりつけ医などにご相談ください。",
  },
  en: {
    heading: "When to see a doctor",
    soon: [
      "Difficulty breathing, or limp and slow to respond",
      "Not able to keep fluids down, or no urine for half a day or more",
      "A fever that comes back after it had gone down",
      "In young children: a seizure, or saying things that don't make sense",
      "A cough that lasts two weeks or more",
    ],
    soonLead: "In the following cases, don't wait too long — see a doctor promptly.",
    emergency: "If a seizure lasts more than five minutes, the person doesn't respond when spoken to, or their lips turn purple, call 119 right away.",
    phone: "At night or on holidays, you can also call the children's medical phone line (#8000) if you're unsure about a child.",
    clinic: "Our clinic is scheduled to open on October 1, 2027, and is not seeing patients yet. If you're worried about symptoms, please talk with your family doctor.",
  },
} as const;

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
        a: `It is the number of patients reported in one week by the clinics the prefecture has designated (sentinel sites), averaged per site. It is not the total number of people who are ill, but it shows whether an illness is rising or falling. ${sentinelSentence(w, lang)}`,
      }
    : {
        q: "「1か所あたりの届け出の平均」とは何ですか？",
        a: `宮崎県が決めた医療機関（定点）から1週間に届け出があった患者さんの数を、1か所あたりの平均にした数字です。かかった人全員の数ではありませんが、増えているか減っているかの目安になります。${sentinelSentence(w, lang)}`,
      };
}

function levelFaq(lang: Lang): KansenFaq {
  return lang === "en"
    ? {
        q: "What are the advisory and warning levels?",
        a: "When the number per reporting site passes a set level, it suggests a large outbreak is happening or may be coming. The Miyazaki Prefecture weekly report lists these as reference values (the standards used up to fiscal 2024): flu advisory 10 and warning 30, gastroenteritis warning 20, strep throat warning 8, and pool fever warning 3. The marks on this page compare the figures with those values; they do not mean the prefecture has issued a warning.",
      }
    : {
        q: "警報・注意報の目安とは何ですか？",
        a: "1か所あたりの数が決められた目安を超えると、大きな流行が起きている、またはこれから起きるおそれがあるという目安です。宮崎県の週報では、インフルエンザは注意報10人・警報30人、感染性胃腸炎は警報20人、溶連菌は警報8人、プール熱は警報3人を、参考の値（令和6年度まで運用していた基準値）として載せています。このページの印は、その値と比べたもので、県が警報や注意報を出したという意味ではありません。",
      };
}

function schoolFaq(lang: Lang, key?: KansenDiseaseKey): KansenFaq {
  const flu = "インフルエンザは「発症した後5日を経過し、かつ、解熱した後2日（幼児は3日）を経過するまで」";
  const covid = "新型コロナは「発症した後5日を経過し、かつ、症状が軽快した後1日を経過するまで」";
  const third = "感染性胃腸炎や溶連菌は、法令で日数が決まっておらず、「医師が感染のおそれがないと認めるまで」が目安";
  if (lang === "en") {
    const parts =
      key === "gastroenteritis"
        ? "For infectious gastroenteritis, the law sets no fixed number of days; children may return once a doctor judges there is no longer a risk of spreading it."
        : key === "covid-19"
          ? "For COVID-19, the guideline is until 5 days have passed since symptoms began and 1 day has passed since symptoms improved."
          : key === "influenza"
            ? "For flu, the guideline is until 5 days have passed since symptoms began and 2 days (3 days for preschool children) have passed since the fever went down."
            : "For flu, until 5 days after symptoms began and 2 days (3 for preschoolers) after the fever went down; for COVID-19, until 5 days after symptoms began and 1 day after they improved. Gastroenteritis and strep throat have no fixed number of days; children return once a doctor judges there is no risk of spreading.";
    return {
      q: "How many days should a child stay home from school or nursery?",
      a: `Under the School Health and Safety Act Enforcement Regulations: ${parts} The final decision follows your school or nursery's rules.`,
      href: "/school-attendance",
      linkLabel: "School infectious diseases and days off",
    };
  }
  const parts =
    key === "gastroenteritis"
      ? `${third}です。`
      : key === "covid-19"
        ? `${covid}が、出席停止の目安です。`
        : key === "influenza"
          ? `${flu}が、出席停止の目安です。`
          : `${flu}、${covid}が、出席停止の目安です。${third}です。`;
  return {
    q: "学校や保育園は何日休みますか？",
    a: `学校保健安全法施行規則では、${parts}最終的には、学校・園の決まりに従ってください。`,
    href: "/school-attendance",
    linkLabel: "学校感染症と出席停止期間の基準",
  };
}

function clinicFaq(lang: Lang): KansenFaq {
  return lang === "en"
    ? {
        q: "Can I be seen at Kibana Nomura Clinic now?",
        a: "Our clinic is scheduled to open on October 1, 2027, and is not seeing patients yet. If you have symptoms, please talk with your family doctor. At night or on holidays, the children's medical phone line (#8000) is also available.",
      }
    : {
        q: "木花のむら診療所で、今みてもらえますか？",
        a: "当診療所は2027年10月1日 開所予定で、今は診療を行っていません。気になる症状があるときは、かかりつけ医などにご相談ください。夜間や休日のお子さんのことは、こども医療でんわ相談（＃8000）もあります。",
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
    a: `${l1}${lang === "en" ? " " : ""}${l2}${area}${lang === "en" ? " (" : "（"}${issueLabel(w, lang)}${lang === "en" ? ")" : "）"}`,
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
  const visit: KansenFaq =
    lang === "en"
      ? {
          q: "When should I see a doctor?",
          a: `${VISIT_GUIDE.en.soonLead} ${VISIT_GUIDE.en.soon.join("; ")}. ${VISIT_GUIDE.en.emergency} ${VISIT_GUIDE.en.phone}`,
        }
      : {
          q: "どんなときに受診したらいいですか？",
          a: `${VISIT_GUIDE.ja.soon.map((x) => `「${x}」`).join("")}といったときは、早めに受診してください。${VISIT_GUIDE.ja.emergency}${VISIT_GUIDE.ja.phone}`,
        };
  return [statusFaq(flu, w, lang), perSiteFaq(w, lang), levelFaq(lang), schoolFaq(lang), visit, update, clinicFaq(lang)];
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
            a: `Since COVID-19 moved to Category 5 in May 2023, it is counted by the same designated clinics as flu, not by counting every case. ${w.sentinels?.ari ? `In the prefecture, ${w.sentinels.ari} clinics report.` : ""} Because flu and COVID-19 are reported by the same type of site, their trends can be viewed side by side.`,
          }
        : {
            q: "新型コロナの数字は、どこから届け出があったものですか？",
            a: `新型コロナは、2023年5月に5類感染症になってから、かかった人全員ではなく、インフルエンザと同じ決められた医療機関（定点）からの届け出で数えています。${w.sentinels?.ari ? `宮崎県では${w.sentinels.ari}か所です。` : ""}インフルエンザと同じ種類の定点なので、増え方・減り方を並べて見ることができます。`,
          },
    );
  } else if (page.disease === "gastroenteritis") {
    out.push(statusFaq(info, w, lang, lang === "en" ? "infectious gastroenteritis (norovirus, etc.)" : "感染性胃腸炎（ノロウイルスなど）"));
    out.push(
      lang === "en"
        ? {
            q: "Do these figures show how many norovirus cases there are?",
            a: "No. These are figures for infectious gastroenteritis as a whole, reported by pediatric clinics, and they do not show the number for each cause, such as norovirus or rotavirus. In winter, viruses such as norovirus are a common cause.",
          }
        : {
            q: "ノロウイルスにかかった人の数は分かりますか？",
            a: "この数字は、小児科の定点から届け出があった感染性胃腸炎（おなかの風邪）全体の数で、ノロウイルスやロタウイルスなど、原因ごとの数は分かりません。冬は、ノロウイルスなどのウイルスが原因のことが多いとされています。",
          },
    );
  } else {
    out.push(statusFaq(info, w, lang));
    const areas = w.diseases[info.key]?.areas;
    if (areas) {
      const list = AREAS.map((a) => (lang === "en" ? `${a.en} ${fmt(areas[a.key] ?? 0)}` : `${a.ja} ${fmt(areas[a.key] ?? 0)}人`)).join(lang === "en" ? ", " : "、");
      out.push(
        lang === "en"
          ? { q: "What are the figures for each area of the prefecture?", a: `Per reporting site, by public health center area: ${list}. (${issueLabel(w, lang)})` }
          : { q: "宮崎県内の地域ごとの数は？", a: `保健所ごとの1か所あたりの数は、${list}です（${issueLabel(w, lang)}）。` },
      );
    }
  }
  out.push(perSiteFaq(w, lang));
  out.push(schoolFaq(lang, page.disease));
  out.push(clinicFaq(lang));
  return out;
}

/** 病気の短い名前（キバナビ・トップの入口用） */
export function topLine(w: KansenWeek, lang: Lang): string {
  const top = orderedDiseases(w)[0];
  return top ? leadLines(top, w, lang, false)[0] : "";
}
