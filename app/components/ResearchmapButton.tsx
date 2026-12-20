import { useSite } from "../lib/site";

/** 所長の研究業績（researchmap）へのボタン。/director・トップの所長プロフィール・/about の3か所で同じ形（2026-12-20 所長承認） */
export default function ResearchmapButton({ className = "" }: { className?: string }) {
  const { t } = useSite();
  const label = t.director.page.researchmap; // 例「研究業績・論文一覧（researchmap）」
  const i = label.search(/[（(]/);
  const main = i > 0 ? label.slice(0, i) : label;
  const sub = i > 0 ? label.slice(i) : "";
  return (
    <a
      href="https://researchmap.jp/shinsuke_nomura"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full border border-primary/40 bg-surface px-4 py-2 text-sm font-bold text-primary-dark transition-colors hover:bg-accent/60 ${className}`}
    >
      <span className="whitespace-nowrap">{main}</span>
      {sub && <span className="whitespace-nowrap text-xs font-medium text-ink/60">{sub}</span>}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
