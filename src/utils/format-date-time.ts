const pad = (value: number) => String(value).padStart(2, "0");

/**
 * 서버 시각(ISO) → 화면 표기 (기기 현지 시간)
 * full: 2026.11.10 06:12 · short: 11/10 06:12 · time: 06:12
 */
export function formatDateTime(
  iso: string,
  format: "full" | "short" | "time" = "short",
) {
  const date = new Date(iso);
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  if (format === "time") return time;
  const monthDay = `${pad(date.getMonth() + 1)}/${pad(date.getDate())}`;
  if (format === "short") return `${monthDay} ${time}`;
  return `${date.getFullYear()}.${monthDay.replace("/", ".")} ${time}`;
}
