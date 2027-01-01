import { jpHeading } from "../lib/jp-break";
type Props = {
  eyebrow: string;
  title?: string;
  align?: "center" | "left";
  /** タイトルを省略し、eyebrow を大きな見出しとして表示する */
  eyebrowAsTitle?: boolean;
  /**
   * 見出しタグ。そのページで最初に現れる唯一の主見出し（ページタイトル）として
   * 使う場合は "h1" を指定する。ホームページ内のセクション見出し等、
   * ページ内に他の見出しと並列で複数存在する場合は既定の "h2" のままにする。
   */
  as?: "h1" | "h2";
};

/**
 * セクション見出し。ラベル＋タイトル。飾りの下線は 2027-01-01 に外した（AIのひな形に見えやすいため。所長指示）。
 */
export default function SectionHeading({
  eyebrow,
  title,
  align = "center",
  eyebrowAsTitle = false,
  as = "h2",
}: Props) {
  const isCenter = align === "center";
  const Heading = as;

  if (eyebrowAsTitle) {
    return (
      <div className={isCenter ? "text-center" : "text-left"}>
        <Heading className="text-2xl font-bold text-ink [text-wrap:balance] sm:text-3xl">
          {jpHeading(eyebrow)}
        </Heading>
      </div>
    );
  }

  return (
    <div className={isCenter ? "text-center" : "text-left"}>
      <span className="eyebrow">{eyebrow}</span>
      <Heading className="mt-5 text-2xl font-bold text-ink [text-wrap:balance] sm:text-3xl">{title ? jpHeading(title) : title}</Heading>
    </div>
  );
}
