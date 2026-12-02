import {
  getServiceDateOptions,
  toServiceDate,
} from "../get-service-date-options";

describe("toServiceDate", () => {
  it("한국 날짜로 바꾼다 (UTC로는 전날 15시 이후가 한국은 다음 날)", () => {
    expect(toServiceDate(new Date("2026-01-04T15:30:00Z"))).toBe("2026-01-05");
    expect(toServiceDate(new Date("2026-01-04T14:59:00Z"))).toBe("2026-01-04");
  });
});

describe("getServiceDateOptions", () => {
  it("어제 ~ 모레를 요일과 함께 돌려준다", () => {
    expect(
      getServiceDateOptions(new Date("2026-11-10T09:00:00+09:00")),
    ).toEqual([
      { value: "2026-11-09", label: "11월 9일(월) 노출분" },
      { value: "2026-11-10", label: "11월 10일(화) 노출분" },
      { value: "2026-11-11", label: "11월 11일(수) 노출분" },
      { value: "2026-11-12", label: "11월 12일(목) 노출분" },
    ]);
  });

  it("월말을 넘기면 다음 달로 넘어간다", () => {
    expect(
      getServiceDateOptions(new Date("2026-11-30T09:00:00+09:00"), [1]),
    ).toEqual([{ value: "2026-12-01", label: "12월 1일(화) 노출분" }]);
  });
});
