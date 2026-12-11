export type ScheduleSlot = {
  open: boolean;
  start?: string;
  end?: string;
};

export type ScheduleDay = {
  am: ScheduleSlot;
  pm: ScheduleSlot;
};

/** 水曜PM の配列インデックス（月=0, 火=1, 水=2） */
export const WED_PM_INDEX = 2;

/**
 * 月〜金（土日祝休み）の受付時間。午前・午後とも診療。
 */
export const SCHEDULE: ScheduleDay[] = [
  // 月 8:30–12:15 + 15:00–18:15
  {
    am: { open: true, start: "8:30", end: "12:15" },
    pm: { open: true, start: "15:00", end: "18:15" },
  },
  // 火 8:30–12:15 + 15:00–18:15
  {
    am: { open: true, start: "8:30", end: "12:15" },
    pm: { open: true, start: "15:00", end: "18:15" },
  },
  // 水 8:30–12:15 + 16:00–19:15（水曜のみ午後16:00開始・最終受付19:15。労務の規定に合わせる。2026-12-08 所長）
  {
    am: { open: true, start: "8:30", end: "12:15" },
    pm: { open: true, start: "16:00", end: "19:15" },
  },
  // 木 8:30–12:15 + 15:00–18:15
  {
    am: { open: true, start: "8:30", end: "12:15" },
    pm: { open: true, start: "15:00", end: "18:15" },
  },
  // 金 8:30–12:15 + 15:00–18:15
  {
    am: { open: true, start: "8:30", end: "12:15" },
    pm: { open: true, start: "15:00", end: "18:15" },
  },
];

/**
 * 表に出す「診療時間」（2026-12-11 所長指示：診療時間をメインに、受付時間は注釈で）。
 * SCHEDULE は受付時間のまま（チャットの「いま受付中か」や構造化データで使う）。
 * 診療は午前・午後とも受付終了の15分後まで（午前 12:15→12:30、午後 18:15→18:30、水曜 19:15→19:30）。
 * 2026-12-11 所長決定：午前の診療を12:00→12:30に延ばし（受付12:15まで）、診療を1日7時間30分にした（職員の休憩は12:30〜15:00）。
 */
function addMinutes(t: string, min: number): string {
  const [h, m] = t.split(":").map(Number);
  const total = h * 60 + m + min;
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}
export const CONSULT_SCHEDULE: ScheduleDay[] = SCHEDULE.map((d) => ({
  am: d.am.open && d.am.end ? { ...d.am, end: addMinutes(d.am.end, 15) } : d.am,
  pm: d.pm.open && d.pm.end ? { ...d.pm, end: addMinutes(d.pm.end, 15) } : d.pm,
}));

