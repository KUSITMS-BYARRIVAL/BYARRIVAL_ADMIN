import { formatDateTime } from "../format-date-time";

// 시간대가 없는 ISO는 현지 시각으로 읽혀 어느 기기에서나 같은 결과가 나온다
const ISO = "2026-11-10T06:12:00";

describe("formatDateTime", () => {
  it("기본은 월/일 시:분", () => {
    expect(formatDateTime(ISO)).toBe("11/10 06:12");
  });

  it("full은 연.월.일 시:분", () => {
    expect(formatDateTime(ISO, "full")).toBe("2026.11.10 06:12");
  });

  it("date는 연.월.일", () => {
    expect(formatDateTime(ISO, "date")).toBe("2026.11.10");
  });

  it("time은 시:분", () => {
    expect(formatDateTime("2026-01-05T09:05:00", "time")).toBe("09:05");
  });
});
