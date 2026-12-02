const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const pad = (value: number) => String(value).padStart(2, "0");

/**
 * 알림 시각 표기 (기기 현지 시간)
 * schedule: 2026.11.11 (수) 20:00 · list: 11.10 20:00 · day: 11.10
 */
export function formatNoticeTime(
  date: Date,
  format: "schedule" | "list" | "day",
) {
  const day = `${pad(date.getMonth() + 1)}.${pad(date.getDate())}`;
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  if (format === "day") return day;
  if (format === "list") return `${day} ${time}`;
  return `${date.getFullYear()}.${day} (${WEEKDAYS[date.getDay()]}) ${time}`;
}
