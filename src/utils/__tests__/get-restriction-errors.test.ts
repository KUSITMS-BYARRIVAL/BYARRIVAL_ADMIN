import { getRestrictionErrors } from "../get-restriction-errors";

describe("getRestrictionErrors", () => {
  it("기간과 사유가 있으면 에러가 없다", () => {
    expect(getRestrictionErrors("DAYS_7", "욕설 닉네임")).toEqual({
      period: undefined,
      reason: undefined,
    });
  });

  it("기간이 없으면 기간 에러, 사유가 공백뿐이면 사유 에러", () => {
    expect(getRestrictionErrors("", "  ")).toEqual({
      period: "기간을 선택해주세요",
      reason: "사유를 입력해주세요",
    });
  });
});
