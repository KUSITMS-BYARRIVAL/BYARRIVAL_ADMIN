import { getSmalltalkErrors } from "../get-smalltalk-errors";

describe("getSmalltalkErrors", () => {
  it("기사와 한마디가 있으면 에러가 없다", () => {
    expect(getSmalltalkErrors("1", "안녕하세요")).toEqual({
      article: undefined,
      message: undefined,
    });
  });

  it("기사를 고르지 않으면 기사 에러", () => {
    expect(getSmalltalkErrors("", "안녕하세요").article).toBe(
      "기사를 선택해주세요",
    );
  });

  it("한마디가 비었거나 공백뿐이면 한마디 에러", () => {
    expect(getSmalltalkErrors("1", "").message).toBe("한마디를 입력해주세요");
    expect(getSmalltalkErrors("1", "   ").message).toBe(
      "한마디를 입력해주세요",
    );
  });
});
