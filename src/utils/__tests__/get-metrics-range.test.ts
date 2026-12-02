import { getMetricsRange, toPeriodDays } from "../get-metrics-range";

describe("toPeriodDays", () => {
  it("고를 수 있는 기간이면 그 값을 쓴다", () => {
    expect(toPeriodDays("7")).toBe(7);
    expect(toPeriodDays("90")).toBe(90);
  });

  it("없거나 모르는 값이면 30일", () => {
    expect(toPeriodDays(null)).toBe(30);
    expect(toPeriodDays("365")).toBe(30);
  });
});

describe("getMetricsRange", () => {
  it("오늘 포함 N일을 yyyy-MM-dd로 준다", () => {
    expect(getMetricsRange(7, new Date(2026, 11, 3, 15, 0))).toEqual({
      from: "2026-11-27",
      to: "2026-12-03",
    });
  });

  it("달 · 해가 바뀌어도 날짜를 맞게 센다", () => {
    expect(getMetricsRange(30, new Date(2026, 0, 5))).toEqual({
      from: "2025-12-07",
      to: "2026-01-05",
    });
  });
});
