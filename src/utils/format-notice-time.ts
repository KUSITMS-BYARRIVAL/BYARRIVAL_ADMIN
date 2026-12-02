const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
// 서버 렌더(UTC 등)와 브라우저가 같은 글자를 내도록 표시는 한국 시간(KST, 서머타임 없음)으로 고정한다
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const pad = (value: number) => String(value).padStart(2, "0");

/**
 * 알림 시각 표기 (KST)
 * schedule: 2026.11.11 (수) 20:00 · list: 11.10 20:00 · day: 11.10
 */
export function formatNoticeTime(
  date: Date,
  format: "schedule" | "list" | "day",
) {
  const kst = new Date(date.getTime() + KST_OFFSET_MS);
  const day = `${pad(kst.getUTCMonth() + 1)}.${pad(kst.getUTCDate())}`;
  const time = `${pad(kst.getUTCHours())}:${pad(kst.getUTCMinutes())}`;
  if (format === "day") return day;
  if (format === "list") return `${day} ${time}`;
  return `${kst.getUTCFullYear()}.${day} (${WEEKDAYS[kst.getUTCDay()]}) ${time}`;
}
