import { getCalendarWeeks } from "../get-calendar-weeks";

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
