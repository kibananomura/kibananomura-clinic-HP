/**
 * 病気の解説ページの挿絵（2026-12-11 院長指示：Museが作った挿絵を Claude が差し込む）。
 * 画像は public/diseases/<slug>-<番号>.jpg。section の見出しのすぐ下に出す。
 * alt は「何の図か」が分かる日本語（画像検索・AIの要約に拾われやすくするため）。
 */
export type DiseaseFigure = {
  section: "pathology" | "tests" | "treatment" | "tip";
  src: string;
  alt: string;
  caption?: string;
  altEn?: string;
  captionEn?: string;
};

export const DISEASE_FIGURES: Record<string, DiseaseFigure[]> = {};
