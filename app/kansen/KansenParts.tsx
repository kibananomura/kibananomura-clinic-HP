"use client";

import Link from "next/link";
import BlogRichText from "../components/BlogRichText";
import {
  AREAS,
  KANSEN_SOURCE_INDEX,
  VISIT_GUIDE,
  cityPrev,
  dateLabel,
  fmt,
  issueLabel,
  levelOf,
  periodLabel,
  recentWeeks,
  trendOf,
  updatedOf,
  weekLabel,
  type KansenDiseaseInfo,
  type KansenFaq,
  type KansenNum,
  type KansenWeek,
  type Lang,
  type Level,
  type Trend,
} from "../lib/kansen";

/** 関連する記事・ページ（サーバー側で題名を引いて渡す） */
export type KansenLink = { href: string; ja: string; en: string };

const CITY_COLOR = "#1E8A4C";
const PREF_COLOR = "#7A8C99";
const LINE_COLOR = "#D9654A";

const T = {
  ja: {
    city: "宮崎市",
    cityLong: "宮崎市（宮崎市保健所）",
    pref: "県全体",
    prefLong: "宮崎県全体",
    disease: "病気",
    perSiteUnit: "人",
    cases: (n: number) => `${n}人`,
    prevWeek: "前の週",
    warning: "警報レベル",
    advisory: "注意報レベル",
    up: "前の週より増えた",
    down: "前の週より減った",
    flat: "前の週とほぼ同じ",
    yAxis: "1か所あたりの届け出の平均（人）",
    tableToggle: "グラフの数字を表で見る",
    weekCol: "週",
    noData: "数字なし",
    warnLine: (v: number) => `警報の目安（${v}人）`,
    advLine: (v: number) => `注意報の目安（${v}人）`,
    offChart: (label: string) => `${label}は、グラフの上の外にあります。`,
  },
  en: {
    city: "Miyazaki City",
    cityLong: "Miyazaki City (city public health center)",
    pref: "Prefecture",
    prefLong: "Miyazaki Prefecture overall",
    disease: "Illness",
    perSiteUnit: "",
    cases: (n: number) => `${n} cases`,
    prevWeek: "prev. week",
    warning: "Warning level",
    advisory: "Advisory level",
    up: "up from the previous week",
    down: "down from the previous week",
    flat: "about the same as the previous week",
    yAxis: "Average reports per site",
    tableToggle: "See the chart figures as a table",
    weekCol: "Week",
    noData: "no data",
    warnLine: (v: number) => `Warning level (${v})`,
    advLine: (v: number) => `Advisory level (${v})`,
    offChart: (label: string) => `${label} is above the top of the chart.`,
  },
};

// ───────── 小さな部品 ─────────

export function TrendMark({ trend, lang }: { trend: Trend | null; lang: Lang }) {
  if (!trend) return null;
  const t = T[lang];
  const mark = trend === "up" ? "↑" : trend === "down" ? "↓" : "→";
  const color = trend === "up" ? "text-[#C0482F]" : trend === "down" ? "text-primary-dark" : "text-ink/50";
  return (
    <span className={`ml-1 font-bold ${color}`} title={t[trend]}>
      <span aria-hidden="true">{mark}</span>
      <span className="sr-only">{t[trend]}</span>
    </span>
  );
}

export function LevelBadge({ level, lang }: { level: Level; lang: Lang }) {
  if (!level) return null;
  const t = T[lang];
  return level === "warning" ? (
    <span className="mt-1 inline-block whitespace-nowrap rounded-full bg-[#FBE3DC] px-2 py-0.5 text-[10px] font-bold leading-tight text-[#A33A22] sm:text-[11px]">
      {t.warning}
    </span>
  ) : (
    <span className="mt-1 inline-block whitespace-nowrap rounded-full bg-[#FFF1D6] px-2 py-0.5 text-[10px] font-bold leading-tight text-[#8A5A00] sm:text-[11px]">
      {t.advisory}
    </span>
  );
}

function NumCell({
  info,
  cur,
  prev,
  lang,
}: {
  info: KansenDiseaseInfo;
  cur?: KansenNum;
  prev?: KansenNum;
  lang: Lang;
}) {
  const t = T[lang];
  if (!cur) return <td className="px-3 py-3 align-top text-xs text-ink/50">{t.noData}</td>;
  return (
    <td className="px-2.5 py-3 align-top">
      <span className="text-base font-bold tabular-nums text-ink sm:text-lg">{fmt(cur.perSite)}</span>
      <TrendMark trend={trendOf(cur, prev)} lang={lang} />
      <span className="block text-[11px] leading-snug text-ink/55">
        {t.cases(cur.count)}
        {prev && (
          <>
            <br />
            {t.prevWeek} {fmt(prev.perSite)}
          </>
        )}
      </span>
      <LevelBadge level={levelOf(info, cur.perSite)} lang={lang} />
    </td>
  );
}

// ───────── ② 主な感染症の表 ─────────

export function KansenTable({
  week,
  diseases,
  lang,
  pageLinks = true,
}: {
  week: KansenWeek;
  diseases: KansenDiseaseInfo[];
  lang: Lang;
  /** 病気ごとのページ（/kansen/〇〇）への「推移を見る」を出すか */
  pageLinks?: boolean;
}) {
  const t = T[lang];
  return (
    <div className="overflow-x-auto rounded-2xl border border-primary/10">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          {issueLabel(week, lang)}
        </caption>
        <thead>
          <tr className="bg-primary/10 text-primary-dark">
            <th scope="col" className="min-w-[6rem] px-2.5 py-2.5 text-xs font-bold">{t.disease}</th>
            <th scope="col" className="px-3 py-2.5 text-xs font-bold">{t.cityLong}</th>
            <th scope="col" className="px-3 py-2.5 text-xs font-bold">{t.prefLong}</th>
          </tr>
        </thead>
        <tbody>
          {diseases.map((info, i) => {
            const d = week.diseases[info.key];
            const nameCell = (
              <>
                {/* 短い呼び方を太字に、正式な名前の残りを小さく（スマホで表が縦に伸びすぎないように） */}
                {info[lang].name.startsWith(`${info[lang].short}（`) || info[lang].name.startsWith(`${info[lang].short} (`) ? (
                  <>
                    <span className="font-bold text-ink">{info[lang].short}</span>
                    <span className="block text-[11px] leading-snug text-ink/60">{info[lang].name.slice(info[lang].short.length)}</span>
                  </>
                ) : (
                  <span className="font-bold text-ink">{info[lang].name}</span>
                )}
                {pageLinks && info.page && (
                  <Link
                    href={`/kansen/${info.page}`}
                    className="mt-1 block text-[11px] font-bold text-primary-dark underline underline-offset-2"
                  >
                    {lang === "en" ? "Trend →" : "推移を見る →"}
                  </Link>
                )}
              </>
            );
            return (
              <tr key={info.key} className={i % 2 === 0 ? "bg-surface" : "bg-cream/60"}>
                <th scope="row" className="min-w-[6rem] max-w-[9rem] px-2.5 py-3 align-top text-sm font-normal leading-snug">
                  {nameCell}
                </th>
                <NumCell info={info} cur={d?.city} prev={cityPrev(week, info.key)} lang={lang} />
                <NumCell info={info} cur={d?.pref} prev={d?.prefPrev} lang={lang} />
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** 表の下の注記（定点の種類・矢印・目安の意味） */
export function TableNotes({ week, lang }: { week: KansenWeek; lang: Lang }) {
  const s = week.sentinels ?? {};
  const myco = week.mycoplasma;
  const ari = week.ari;
  const mycoText = week.text?.[lang]?.mycoplasma;
  if (lang === "en") {
    return (
      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-ink/65">
        <li>・The large number is the average number of reports per site in one week; below it are the number of cases and the previous week&apos;s figure. Arrows compare with the previous week (↑↓ for a change of 10% or more, → for less).</li>
        <li>・Flu and COVID-19 are reported by {s.ari ? `${s.ari} ` : ""}designated clinics; the other illnesses by {s.pediatric ? `${s.pediatric} ` : ""}pediatric clinics. Because the type of site differs, don&apos;t compare figures across these two groups.</li>
        <li>・The &quot;Warning level&quot; / &quot;Advisory level&quot; marks show figures at or above the reference values listed in the prefecture&apos;s weekly report. They do not mean the prefecture has issued a warning.</li>
        {myco && (
          <li>
            ・Mycoplasma pneumonia (a different type of site, so not in the table):{" "}
            {mycoText ?? `${myco.pref.count} case(s) prefecture-wide, ${fmt(myco.pref.perSite)} per site (${s.base ? `${s.base} ` : ""}larger core hospitals).`}
          </li>
        )}
        {ari && (
          <li>・Acute respiratory infections (sore throat, cough, runny nose, etc.; figures for week {ari.week}): {fmt(ari.pref.perSite)} per site prefecture-wide{ari.prefPrev ? ` (previous week ${fmt(ari.prefPrev.perSite)})` : ""}{ari.city ? `, Miyazaki City ${fmt(ari.city.perSite)}` : ""}.</li>
        )}
      </ul>
    );
  }
  return (
    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-ink/65">
      <li>・大きな数字は「1週間の、1か所あたりの届け出の平均（人）」、その下は届け出の人数と前の週の数字です。矢印は前の週との比べです（1割以上の増減を↑↓、それより小さいものを→）。</li>
      <li>・インフルエンザと新型コロナは県内{s.ari ? `${s.ari}か所の` : "の決められた"}医療機関、ほかの病気は小児科{s.pediatric ? `の${s.pediatric}か所` : ""}からの届け出です。届け出る医療機関の種類がちがうため、この2つのグループの数字どうしは比べないでください。</li>
      <li>・「警報レベル」「注意報レベル」の印は、宮崎県の週報に載っている参考の値（警報・注意報の目安）以上のときに付けています。県が警報や注意報を出したという意味ではありません。</li>
      {myco && (
        <li>
          ・マイコプラズマ肺炎（定点の種類がちがうため、表には入れていません）：
          {mycoText ?? `比較的大きな病院${s.base ? `の${s.base}か所` : ""}からの届け出で、県全体で${myco.pref.count}人（1か所あたり${fmt(myco.pref.perSite)}人）でした。`}
        </li>
      )}
      {ari && (
        <li>・のどの痛み・せき・鼻水などの急性呼吸器感染症（第{ari.week}週の数字）：県全体で1か所あたり{fmt(ari.pref.perSite)}人{ari.prefPrev ? `（前の週 ${fmt(ari.prefPrev.perSite)}人）` : ""}{ari.city ? `、宮崎市は${fmt(ari.city.perSite)}人` : ""}です。</li>
      )}
    </ul>
  );
}

// ───────── 地域別（保健所ごと） ─────────

export function AreaTable({ week, info, lang }: { week: KansenWeek; info: KansenDiseaseInfo; lang: Lang }) {
  const areas = week.diseases[info.key]?.areas;
  if (!areas) return null;
  return (
    <div className="overflow-x-auto rounded-2xl border border-primary/10">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{lang === "en" ? "By public health center area" : "保健所ごとの1か所あたりの数"}</caption>
        <thead>
          <tr className="bg-primary/10 text-primary-dark">
            <th scope="col" className="px-3 py-2 text-xs font-bold">{lang === "en" ? "Area (public health center)" : "地域（保健所）"}</th>
            <th scope="col" className="px-3 py-2 text-xs font-bold">{lang === "en" ? "Per site" : "1か所あたり"}</th>
          </tr>
        </thead>
        <tbody>
          {AREAS.map((a, i) => {
            const v = areas[a.key];
            if (v === undefined) return null;
            return (
              <tr key={a.key} className={i % 2 === 0 ? "bg-surface" : "bg-cream/60"}>
                <th scope="row" className={`px-3 py-2 font-normal ${a.key === "miyazakiCity" ? "font-bold text-primary-dark" : "text-ink"}`}>
                  {a[lang]}
                </th>
                <td className="px-3 py-2">
                  <span className="font-bold tabular-nums">{fmt(v)}</span>
                  <span className="ml-2 align-middle">
                    <LevelBadge level={levelOf(info, v)} lang={lang} />
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ───────── ③ 推移のグラフ（静的なSVG） ─────────

function niceStep(max: number): number {
  const raw = max / 4;
  const pow = 10 ** Math.floor(Math.log10(raw || 1));
  for (const m of [1, 2, 2.5, 5, 10]) if (raw <= m * pow) return m * pow;
  return 10 * pow;
}

export function KansenChart({ info, lang, weeks = 12 }: { info: KansenDiseaseInfo; lang: Lang; weeks?: number }) {
  const t = T[lang];
  const rows = recentWeeks(weeks);
  const city = rows.map((r) => r.week?.diseases[info.key]?.city?.perSite ?? null);
  const pref = rows.map((r) => r.week?.diseases[info.key]?.pref?.perSite ?? null);
  const values = [...city, ...pref].filter((v): v is number => v !== null);
  const dataMax = Math.max(1, ...values);
  const lines = [
    info.warning !== undefined ? { v: info.warning, label: t.warnLine(info.warning), dash: "6 4" } : null,
    info.advisory !== undefined ? { v: info.advisory, label: t.advLine(info.advisory), dash: "2 4" } : null,
  ].filter((l): l is { v: number; label: string; dash: string } => !!l);
  // 目安の線が数字よりずっと上にあるときは、線を出さずに注記にする（低い数字の動きが見えなくならないように）
  const shownLines = lines.filter((l) => l.v <= dataMax * 1.6);
  const hiddenLines = lines.filter((l) => l.v > dataMax * 1.6);
  const top = Math.max(dataMax, ...shownLines.map((l) => l.v));
  const step = niceStep(top * 1.1);
  const yMax = Math.ceil((top * 1.08) / step) * step;

  const W = 400;
  const H = 250;
  const m = { l: 40, r: 14, t: 14, b: 34 };
  const iw = W - m.l - m.r;
  const ih = H - m.t - m.b;
  const x = (i: number) => m.l + (rows.length === 1 ? iw / 2 : (i * iw) / (rows.length - 1));
  const y = (v: number) => m.t + ih - (v / yMax) * ih;
  const path = (vals: (number | null)[]) => {
    let d = "";
    let pen = false;
    vals.forEach((v, i) => {
      if (v === null) {
        pen = false;
        return;
      }
      d += `${pen ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
      pen = true;
    });
    return d;
  };
  const ticks: number[] = [];
  for (let v = 0; v <= yMax + 1e-9; v += step) ticks.push(Number(v.toFixed(2)));
  const every = Math.ceil(rows.length / 6);
  const label = (start: string) => {
    const [, mm, dd] = start.split("-").map(Number);
    return `${mm}/${dd}`;
  };

  return (
    <figure className="mx-auto max-w-[560px]">
      <ul className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/75">
        <li className="inline-flex items-center gap-1.5">
          <svg width="22" height="8" aria-hidden="true"><line x1="0" y1="4" x2="22" y2="4" stroke={CITY_COLOR} strokeWidth="3" /></svg>
          {t.cityLong}
        </li>
        <li className="inline-flex items-center gap-1.5">
          <svg width="22" height="8" aria-hidden="true"><line x1="0" y1="4" x2="22" y2="4" stroke={PREF_COLOR} strokeWidth="3" /></svg>
          {t.prefLong}
        </li>
        {shownLines.map((l) => (
          <li key={l.v} className="inline-flex items-center gap-1.5">
            <svg width="22" height="8" aria-hidden="true"><line x1="0" y1="4" x2="22" y2="4" stroke={LINE_COLOR} strokeWidth="2" strokeDasharray={l.dash} /></svg>
            {l.label}
          </li>
        ))}
      </ul>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={
          lang === "en"
            ? `${info.en.name}: average reports per site over the last ${weeks} weeks, Miyazaki City and the prefecture`
            : `${info.ja.name}の直近${weeks}週の1か所あたりの届け出の平均（宮崎市と県全体）`
        }
      >
        {ticks.map((v) => (
          <g key={v}>
            <line x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} stroke="#15241A" strokeOpacity={v === 0 ? 0.35 : 0.08} />
            <text x={m.l - 6} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#15241A" fillOpacity="0.6">
              {Number.isInteger(v) ? v : v.toFixed(1)}
            </text>
          </g>
        ))}
        {shownLines.map((l) => (
          <line key={l.v} x1={m.l} x2={W - m.r} y1={y(l.v)} y2={y(l.v)} stroke={LINE_COLOR} strokeWidth="1.5" strokeDasharray={l.dash} />
        ))}
        {rows.map((r, i) =>
          (rows.length - 1 - i) % every === 0 ? (
            <text key={r.ord} x={x(i)} y={H - m.b + 16} textAnchor="middle" fontSize="11" fill="#15241A" fillOpacity="0.6">
              {label(r.start)}
            </text>
          ) : null,
        )}
        <text x={W - m.r} y={H - 4} textAnchor="end" fontSize="10" fill="#15241A" fillOpacity="0.5">
          {lang === "en" ? "(week starting)" : "（週のはじめの日）"}
        </text>
        <path d={path(pref)} fill="none" stroke={PREF_COLOR} strokeWidth="2.5" strokeLinejoin="round" />
        <path d={path(city)} fill="none" stroke={CITY_COLOR} strokeWidth="3" strokeLinejoin="round" />
        {pref.map((v, i) => (v === null ? null : <circle key={`p${i}`} cx={x(i)} cy={y(v)} r="3" fill={PREF_COLOR} />))}
        {city.map((v, i) => (v === null ? null : <circle key={`c${i}`} cx={x(i)} cy={y(v)} r="3.5" fill={CITY_COLOR} />))}
        {city.at(-1) !== null && city.at(-1) !== undefined && (
          <text x={x(rows.length - 1) - 6} y={y(city.at(-1)!) - 8} textAnchor="end" fontSize="12" fontWeight="bold" fill={CITY_COLOR}>
            {fmt(city.at(-1)!)}
          </text>
        )}
      </svg>
      <figcaption className="mt-1 text-xs text-ink/60">
        {t.yAxis}
        {hiddenLines.length > 0 && <> ・{hiddenLines.map((l) => t.offChart(l.label)).join(" ")}</>}
      </figcaption>
      <details className="mt-3 rounded-2xl border border-primary/10 bg-surface/80 px-4 py-2 text-sm">
        <summary className="cursor-pointer py-1 text-xs font-bold text-primary-dark">{t.tableToggle}</summary>
        <div className="overflow-x-auto">
          <table className="mt-2 w-full border-collapse text-left text-xs">
            <thead>
              <tr className="text-ink/60">
                <th scope="col" className="py-1 pr-3 font-bold">{t.weekCol}</th>
                <th scope="col" className="py-1 pr-3 font-bold">{t.city}</th>
                <th scope="col" className="py-1 font-bold">{t.pref}</th>
              </tr>
            </thead>
            <tbody>
              {[...rows].reverse().map((r) => (
                <tr key={r.ord} className="border-t border-primary/10">
                  <th scope="row" className="py-1 pr-3 font-normal">
                    {r.week ? `${weekLabel(r.week, lang)}（${periodLabel(r.week, lang)}）` : label(r.start)}
                  </th>
                  <td className="py-1 pr-3 tabular-nums">{r.week?.diseases[info.key]?.city ? fmt(r.week.diseases[info.key].city!.perSite) : "—"}</td>
                  <td className="py-1 tabular-nums">{r.week?.diseases[info.key]?.pref ? fmt(r.week.diseases[info.key].pref!.perSite) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

// ───────── ⑤ 受診の目安 ─────────

export function VisitGuide({ lang }: { lang: Lang }) {
  const g = VISIT_GUIDE[lang];
  return (
    <>
      <p className="text-[15px] leading-relaxed text-ink/80">{g.soonLead}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-ink/80">
        {g.soon.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <p className="mt-3 rounded-2xl bg-[#FBE3DC]/60 p-4 text-[15px] font-bold leading-relaxed text-[#7A2A17]">{g.emergency}</p>
      <p className="mt-3 text-sm leading-relaxed text-ink/75">{g.phone}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink/75">{g.clinic}</p>
    </>
  );
}

export function LinkList({ links, lang }: { links: KansenLink[]; lang: Lang }) {
  if (links.length === 0) return null;
  return (
    <ul className="space-y-2">
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            className="flex items-center justify-between gap-3 rounded-2xl border border-primary/15 px-4 py-3 text-sm font-bold text-ink transition-colors hover:bg-accent/60 hover:text-primary-dark"
          >
            <span className="jp-wrap">{lang === "en" ? l.en : l.ja}</span>
            <span aria-hidden="true" className="shrink-0 text-primary">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// ───────── ⑥ よくある質問 ─────────

export function FaqList({ faqs }: { faqs: KansenFaq[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="group rounded-2xl border border-primary/15 bg-surface px-5 py-3">
          <summary className="cursor-pointer list-none py-1 text-[15px] font-bold text-ink">
            <span className="mr-1.5 text-primary">Q.</span>
            {f.q}
          </summary>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{f.a}</p>
          {f.href && (
            <Link href={f.href} className="mt-2 inline-block text-sm font-bold text-primary-dark underline underline-offset-2">
              {f.linkLabel} →
            </Link>
          )}
        </details>
      ))}
    </div>
  );
}

// ───────── ⑦ これまでの週 ─────────

export function PastWeeks({ weeks, lang, top }: { weeks: KansenWeek[]; lang: Lang; top: KansenDiseaseInfo }) {
  if (weeks.length === 0) return null;
  return (
    <details className="rounded-[1.75rem] bg-surface/90 p-6 shadow-card sm:p-7">
      <summary className="cursor-pointer text-lg font-bold text-primary-dark">
        {lang === "en" ? `Previous weeks (${weeks.length})` : `これまでの週（${weeks.length}週分）`}
      </summary>
      <ol className="mt-4 space-y-4">
        {weeks.map((w) => {
          const d = w.diseases[top.key];
          const summary = w.text?.[lang]?.summary;
          return (
            <li key={w.id} className="border-t border-primary/10 pt-3">
              <p className="text-sm font-bold text-ink">
                {weekLabel(w, lang)}（{periodLabel(w, lang)}）
              </p>
              {d?.city && d?.pref && (
                <p className="mt-0.5 text-xs text-ink/60">
                  {lang === "en"
                    ? `${top.en.name}: Miyazaki City ${fmt(d.city.perSite)} / prefecture ${fmt(d.pref.perSite)} per site`
                    : `${top.ja.name}：宮崎市 ${fmt(d.city.perSite)}人／県全体 ${fmt(d.pref.perSite)}人（1か所あたり）`}
                </p>
              )}
              {summary && (
                <div className="mt-1.5 text-sm leading-relaxed text-ink/80 [&_p]:mt-0">
                  <BlogRichText text={summary} />
                </div>
              )}
              <a href={w.source} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs text-ink/55 underline underline-offset-2">
                {lang === "en" ? "Weekly report (PDF)" : "この週の週報（PDF）"}
                <span aria-hidden="true" className="ml-0.5">↗</span>
              </a>
            </li>
          );
        })}
      </ol>
    </details>
  );
}

// ───────── ⑧ 出典 ─────────

export function Sources({ week, lang }: { week: KansenWeek; lang: Lang }) {
  return (
    <div className="rounded-2xl bg-surface/90 p-5 text-xs leading-relaxed text-ink/65 shadow-card">
      <p className="font-bold text-ink/70">{lang === "en" ? "Sources" : "出典"}</p>
      <ul className="mt-1.5 space-y-1">
        <li>
          <a href={week.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary-dark">
            {lang === "en"
              ? `Miyazaki Prefecture Infectious Disease Surveillance Center, "Miyazaki Prefecture Infectious Disease Weekly Report" No. ${week.week} (${periodLabel(week, lang)}; published ${dateLabel(week.published, lang)})`
              : `宮崎県感染症情報センター「宮崎県感染症週報」第${week.week}号（${periodLabel(week, lang)}、${dateLabel(week.published, lang)}発行）`}
          </a>
        </li>
        <li>
          <a href={KANSEN_SOURCE_INDEX} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary-dark">
            {lang === "en" ? "Miyazaki Prefecture Infectious Disease Surveillance Center (list of weekly reports)" : "宮崎県感染症情報センター（週報の一覧）"}
          </a>
        </li>
      </ul>
      <p className="mt-2">
        {lang === "en"
          ? 'Miyazaki City figures are taken from the "Miyazaki City" (Miyazaki City Public Health Center) column of the same weekly report. The advisory and warning levels are the reference values printed in the report (standards used up to fiscal 2024). Figures before this week come from the weekly report for each week.'
          : "宮崎市の数字は、同じ週報の「宮崎市」（宮崎市保健所）の欄です。注意報・警報の目安は、週報に載っている参考の値（令和6年度まで運用していた基準値）です。前の週までの数字は、それぞれの週の週報からとっています。"}
      </p>
      <p className="mt-1">
        {lang === "en" ? `Last updated: ${dateLabel(updatedOf(week), lang)}` : `最終更新日：${dateLabel(updatedOf(week), lang)}`}
      </p>
    </div>
  );
}

/** 画面に出す道しるべ（トップ ＞ 宮崎市の感染症 ＞ …） */
export function KansenBreadcrumbs({ lang, current }: { lang: Lang; current?: string }) {
  return (
    <nav aria-label={lang === "en" ? "Breadcrumb" : "現在の位置"} className="mb-5 text-xs text-ink/60 sm:text-sm">
      <ol className="flex min-w-0 items-center gap-1.5">
        <li className="shrink-0">
          <Link href="/" className="underline-offset-2 hover:text-primary-dark hover:underline">
            {lang === "en" ? "Home" : "トップ"}
          </Link>
        </li>
        <li aria-hidden="true" className="shrink-0">›</li>
        {current ? (
          <>
            <li className="shrink-0">
              <Link href="/kansen" className="font-bold text-primary-dark underline-offset-2 hover:underline">
                {lang === "en" ? "Infections in Miyazaki City" : "宮崎市の感染症"}
              </Link>
            </li>
            <li aria-hidden="true" className="shrink-0">›</li>
            <li aria-current="page" className="min-w-0 truncate">{current}</li>
          </>
        ) : (
          <li aria-current="page" className="min-w-0 truncate">
            {lang === "en" ? "Infections in Miyazaki City" : "宮崎市の感染症"}
          </li>
        )}
      </ol>
    </nav>
  );
}

/** md の段落（空行区切り）を BlogRichText で描く */
export function RichBlocks({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <>
      {text.split(/\n\s*\n/).map((block, i) => (
        <BlogRichText key={i} text={block} />
      ))}
    </>
  );
}
