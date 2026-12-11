"use client";

import { useEffect } from "react";

/**
 * LINEリッチメニューなどから #見出し 付きで開いたとき、画像やバナーの表示で
 * ページの高さが後から変わっても、目的の見出しにきちんと止まるようにする。
 */
export default function ScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || id === "kibanabi") return;
    const go = () => document.getElementById(id)?.scrollIntoView({ block: "start" });
    const timers = [300, 900, 1800].map((ms) => window.setTimeout(go, ms));
    window.addEventListener("load", go, { once: true });
    const stop = () => timers.forEach((t) => window.clearTimeout(t));
    window.addEventListener("wheel", stop, { once: true, passive: true });
    window.addEventListener("touchstart", stop, { once: true, passive: true });
    return () => {
      stop();
      window.removeEventListener("load", go);
    };
  }, []);
  return null;
}
