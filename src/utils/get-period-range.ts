const DAY_MS = 24 * 60 * 60 * 1000;

export type PeriodRange = { from: Date | null; to: Date | null };

/** 최근 N일 (오늘 포함 N일: 시작일 0시 ~ 지금) */
export function getRecentRange(days: number, now: Date) {
  const from = new Date(now);
  from.setDate(now.getDate() - (days - 1));
  from.setHours(0, 0, 0, 0);
  return { from, to: now };
}

/**
 * 직접 선택에서 날짜를 눌렀을 때 다음 범위.
 * 시작일만 고른 상태에서 그날 이후를 누르면 종료일, 아니면 시작일을 다시 고른다
 */
export function selectPeriodDate(range: PeriodRange, date: Date): PeriodRange {
  if (range.from && !range.to && date >= range.from)
    return { from: range.from, to: date };
  return { from: date, to: null };
}

/**
 * 직접 선택에서 고를 수 없는 날: 오늘 이후, 그리고 종료일을 고를 차례면 시작일 포함 maxDays일을 넘는 날
 */
export function isPeriodDateDisabled(
  range: PeriodRange,
  date: Date,
  today: Date,
  maxDays: number,
) {
  const endOfToday = new Date(today);
  endOfToday.setHours(23, 59, 59, 999);
  if (date > endOfToday) return true;
  if (!range.from || range.to) return false;
  return (
    Math.round((date.getTime() - range.from.getTime()) / DAY_MS) >= maxDays
  );
}
