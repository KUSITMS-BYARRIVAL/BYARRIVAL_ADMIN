import { MIN_SAMPLE } from "./to-funnel-rows";

/** 비율(%). 분모가 표본 30명 미만이거나 없으면 null — 화면에 "–" */
export function toRate(part: number | null, total: number | null) {
  if (part === null || total === null || total < MIN_SAMPLE) return null;
  return (part / total) * 100;
}

/** 앞 기간 대비 증감(%). 앞 기간 값이 없거나 0이면 null */
export function toChange(value: number, previous: number | null) {
  if (!previous) return null;
  return ((value - previous) / previous) * 100;
}
