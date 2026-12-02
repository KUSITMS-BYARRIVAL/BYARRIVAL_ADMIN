import { toChange, toRate } from "../to-rate";

describe("toRate", () => {
  it("분모가 30 이상이면 비율(%)을 준다", () => {
    expect(toRate(15, 60)).toBe(25);
  });

  it("분모가 30 미만 · 없으면 null", () => {
    expect(toRate(10, 29)).toBeNull();
    expect(toRate(0, 0)).toBeNull();
    expect(toRate(10, null)).toBeNull();
    expect(toRate(null, 100)).toBeNull();
  });
});

describe("toChange", () => {
  it("앞 기간 대비 증감(%)을 준다", () => {
    expect(toChange(120, 100)).toBe(20);
    expect(toChange(80, 100)).toBe(-20);
  });

  it("앞 기간 값이 없거나 0이면 null", () => {
    expect(toChange(10, null)).toBeNull();
    expect(toChange(10, 0)).toBeNull();
  });
});
