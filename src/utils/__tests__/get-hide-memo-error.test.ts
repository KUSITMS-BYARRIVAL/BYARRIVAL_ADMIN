import { getHideMemoError } from "../get-hide-memo-error";

describe("getHideMemoError", () => {
  it("기타인데 메모가 없거나 공백뿐이면 안내 문구", () => {
    expect(getHideMemoError("other", "")).toBe("메모를 입력해주세요");
    expect(getHideMemoError("other", "   ")).toBe("메모를 입력해주세요");
  });

  it("기타라도 메모가 있으면 통과", () => {
    expect(getHideMemoError("other", "광고성 기사")).toBeUndefined();
  });

  it("기타가 아니면 메모 없이도 통과", () => {
    expect(getHideMemoError("copyright", "")).toBeUndefined();
  });
});
