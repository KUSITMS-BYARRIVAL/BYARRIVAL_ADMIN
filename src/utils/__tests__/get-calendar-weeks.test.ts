import { getCalendarWeeks, isSameDay } from "../get-calendar-weeks";

describe("getCalendarWeeks", () => {
  it("2026년 11월은 일요일에 시작해 5주, 끝은 빈칸으로 채운다", () => {
    const weeks = getCalendarWeeks(2026, 10);
    expect(weeks).toHaveLength(5);
    expect(weeks[0][0]?.getDate()).toBe(1);
    expect(weeks[4].map((day) => day?.getDate() ?? null)).toEqual([
      29,
      30,
      null,
      null,
      null,
      null,
      null,
    ]);
  });

  it("월 중간 요일에 시작하면 앞을 빈칸으로 채운다 (2026년 12월은 화요일 시작)", () => {
    const [first] = getCalendarWeeks(2026, 11);
    expect(first.slice(0, 2)).toEqual([null, null]);
    expect(first[2]?.getDate()).toBe(1);
  });
});

describe("isSameDay", () => {
  it("시각이 달라도 날짜가 같으면 true", () => {
    expect(
      isSameDay(new Date(2026, 10, 11, 8), new Date(2026, 10, 11, 23)),
    ).toBe(true);
    expect(isSameDay(new Date(2026, 10, 11), new Date(2026, 10, 12))).toBe(
      false,
    );
  });
});
