import { formatNoticeTime } from "../format-notice-time";

const DATE = new Date("2026-11-11T20:05:00+09:00");

describe("formatNoticeTime", () => {
  it("schedule: 연.월.일 (요일) 시:분 (KST)", () => {
    expect(formatNoticeTime(DATE, "schedule")).toBe("2026.11.11 (수) 20:05");
  });

  it("list: 월.일 시:분 · day: 월.일", () => {
    expect(formatNoticeTime(DATE, "list")).toBe("11.11 20:05");
    expect(formatNoticeTime(new Date("2026-01-05T00:00:00+09:00"), "day")).toBe(
      "01.05",
    );
  });

  it("기기 시간대와 상관없이 KST로 보여준다 (UTC 15시 = 다음 날 0시)", () => {
    expect(formatNoticeTime(new Date("2026-11-10T15:30:00Z"), "list")).toBe(
      "11.11 00:30",
    );
  });
});
