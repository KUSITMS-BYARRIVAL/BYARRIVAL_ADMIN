import {
  getRecentRange,
  isPeriodDateDisabled,
  selectPeriodDate,
} from "../get-period-range";

const day = (date: number, month = 10) => new Date(2026, month, date);

describe("getRecentRange", () => {
  it("최근 30일은 오늘 포함 30일 (시작일 0시부터)", () => {
    const now = new Date(2026, 10, 30, 15);
    expect(getRecentRange(30, now)).toEqual({ from: day(1), to: now });
  });
});

describe("selectPeriodDate", () => {
  it("처음 누르면 시작일, 그 뒤 날을 누르면 종료일", () => {
    const started = selectPeriodDate({ from: null, to: null }, day(5));
    expect(started).toEqual({ from: day(5), to: null });
    expect(selectPeriodDate(started, day(10))).toEqual({
      from: day(5),
      to: day(10),
    });
  });

  it("시작일보다 앞을 누르거나 범위를 다 고른 뒤 누르면 시작일을 다시 고른다", () => {
    expect(selectPeriodDate({ from: day(5), to: null }, day(3))).toEqual({
      from: day(3),
      to: null,
    });
    expect(selectPeriodDate({ from: day(5), to: day(10) }, day(7))).toEqual({
      from: day(7),
      to: null,
    });
  });
});

describe("isPeriodDateDisabled", () => {
  const today = day(30);

  it("오늘 이후는 고를 수 없고 오늘은 고를 수 있다", () => {
    const empty = { from: null, to: null };
    expect(isPeriodDateDisabled(empty, day(1, 11), today, 92)).toBe(true);
    expect(isPeriodDateDisabled(empty, day(30), today, 92)).toBe(false);
  });

  it("종료일을 고를 차례면 시작일 포함 92일까지만 고를 수 있다", () => {
    const range = { from: day(1, 7), to: null }; // 8월 1일
    // 8월 1일 + 91일 = 10월 31일(92일째)은 가능, 11월 1일(93일째)은 불가
    expect(isPeriodDateDisabled(range, day(31, 9), today, 92)).toBe(false);
    expect(isPeriodDateDisabled(range, day(1), today, 92)).toBe(true);
  });
});
