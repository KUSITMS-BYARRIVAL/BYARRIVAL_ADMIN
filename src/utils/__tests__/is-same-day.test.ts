import { isSameDay } from "../is-same-day";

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
