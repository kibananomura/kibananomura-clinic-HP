/* eslint-disable @next/next/no-img-element */
/**
 * PCで見ている人向けの公式LINEのQRコード（スマホのLINEで読み取る）。スマホでは出さない（ボタンを押せばよいため）。2026-12-13
 */
export default function LineQr({ caption, className = "" }: { caption: string; className?: string }) {
  return (
    <div className={`hidden flex-col items-center gap-2 sm:flex ${className}`}>
      <img src="/line-qr.png" alt="公式LINEの友だち追加用QRコード" width={132} height={132} className="rounded-xl bg-white p-1.5 shadow-card" />
      <p className="text-xs font-bold">{caption}</p>
    </div>
  );
}
