import type { CSSProperties, ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
};

/**
 * Fade + rise on first paint, done with CSS only.
 * 以前はJavaScriptが読み込まれるまで透明（opacity:0）のままだったため、
 * LINE等のアプリ内ブラウザでページがなかなか表示されなかった（2026-12-10 修正）。
 * CSSのアニメーションなので、JavaScriptを待たずに表示される。
 */
export default function FadeIn({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: FadeInProps) {
  const Tag = as;
  const style = {
    animationDelay: delay ? `${Math.min(delay, 0.3)}s` : undefined,
    "--kb-fade-y": `${Math.min(y, 24)}px`,
  } as CSSProperties;
  return (
    <Tag className={className ? `kb-fade-up ${className}` : "kb-fade-up"} style={style}>
      {children}
    </Tag>
  );
}
