import { formatNoticeTime } from "../format-notice-time";

const DATE = new Date(2026, 10, 11, 20, 5);

describe("formatNoticeTime", () => {
  it("schedule: 연.월.일 (요일) 시:분", () => {
    expect(formatNoticeTime(DATE, "schedule")).toBe("2026.11.11 (수) 20:05");
  });

  it("list: 월.일 시:분 · day: 월.일", () => {
    expect(formatNoticeTime(DATE, "list")).toBe("11.11 20:05");
    expect(formatNoticeTime(new Date(2026, 0, 5), "day")).toBe("01.05");
  });
});
