const pad = (value: number) => String(value).padStart(2, "0");

/**
 * 서버 시각(ISO) → 화면 표기 (기기 현지 시간)
 * full: 2026.11.10 06:12 · short: 11/10 06:12 · time: 06:12 · date: 2026.11.10
 */
export function formatDateTime(
  iso: string,
  format: "full" | "short" | "time" | "date" = "short",
) {
  const date = new Date(iso);
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  if (format === "time") return time;
  const monthDay = `${pad(date.getMonth() + 1)}/${pad(date.getDate())}`;
  if (format === "short") return `${monthDay} ${time}`;
  const fullDate = `${date.getFullYear()}.${monthDay.replace("/", ".")}`;
  return format === "date" ? fullDate : `${fullDate} ${time}`;
}
