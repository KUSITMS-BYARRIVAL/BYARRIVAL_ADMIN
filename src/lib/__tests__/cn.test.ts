import { cn } from "../cn";

describe("cn", () => {
  it("글자 토큰과 글자 색을 함께 쓰면 둘 다 남긴다", () => {
    expect(cn("text-caption1-r", "text-danger")).toBe(
      "text-caption1-r text-danger",
    );
  });

  it("같은 종류가 겹치면 뒤의 것만 남긴다", () => {
    expect(cn("text-caption1-r", "text-body2-m")).toBe("text-body2-m");
    expect(cn("text-primary", "text-danger")).toBe("text-danger");
  });

  it("거짓 값은 무시한다", () => {
    expect(cn("bg-btn-neutral", false && "bg-btn-disabled", undefined)).toBe(
      "bg-btn-neutral",
    );
  });
});
