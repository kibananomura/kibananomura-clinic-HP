"use client";

import { useEffect, useState } from "react";

/**
 * 診療時間の表で「今日」の曜日に印を付ける（2026-12-11 院長：Web集患施策「今日」表示）。
 * 日本時間で月=0〜金=4、土日は -1。サーバーと端末で表示がずれないよう、画面に出てから決める。
 */
export function useTodayIndex(): number {
  const [idx, setIdx] = useState(-1);
  useEffect(() => {
    const jst = new Date(Date.now() + 9 * 60 * 60 * 1000);
    const d = jst.getUTCDay();
    setIdx(d >= 1 && d <= 5 ? d - 1 : -1);
  }, []);
  return idx;
}
