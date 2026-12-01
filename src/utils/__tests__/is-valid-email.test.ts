import { isValidEmail } from "../is-valid-email";

describe("isValidEmail", () => {
  it("아이디@도메인.최상위 형식이면 통과한다", () => {
    expect(isValidEmail("ops@dochak.kr")).toBe(true);
  });

  it.each([
    ["최상위 도메인이 없음", "admin@dochak"],
    ["@가 없음", "admin.dochak.kr"],
    ["빈 문자열", ""],
    ["앞뒤 공백", " ops@dochak.kr "],
    ["중간 공백", "ops @dochak.kr"],
  ])("%s이면 통과하지 않는다", (_, value) => {
    expect(isValidEmail(value)).toBe(false);
  });
});
