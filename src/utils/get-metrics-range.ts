import { getRecentRange } from "./get-period-range";

export const PERIOD_DAYS = [7, 30, 90] as const;
export type PeriodDays = (typeof PERIOD_DAYS)[number];

const DEFAULT_PERIOD_DAYS: PeriodDays = 30;

/** 주소의 ?period 값 → 기간(일). 없거나 모르는 값이면 30일 */
export function toPeriodDays(value: string | null): PeriodDays {
  return (
    PERIOD_DAYS.find((days) => String(days) === value) ?? DEFAULT_PERIOD_DAYS
  );
}

const pad = (value: number) => String(value).padStart(2, "0");
const toDateParam = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/**
 * 지표 API 조회 기간: 오늘 포함 최근 N일 (yyyy-MM-dd, 둘 다 포함)
 * 서버는 KST 날짜로 받는다. 어드민은 국내에서만 쓰므로 기기 현지 날짜를 그대로 보낸다
 */
export function getMetricsRange(days: PeriodDays, now: Date) {
  const { from, to } = getRecentRange(days, now);
  return { from: toDateParam(from), to: toDateParam(to) };
}
