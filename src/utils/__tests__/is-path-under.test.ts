import { isPathUnder } from "../is-path-under";

describe("isPathUnder", () => {
  it.each(["/articles", "/articles/1", "/articles/1/edit"])(
    "%s는 /articles 아래로 본다",
    (pathname) => {
      expect(isPathUnder(pathname, "/articles")).toBe(true);
    },
  );

  it.each(["/", "/articles-archive", "/notice", "/editor-picks"])(
    "%s는 /articles 아래가 아니다",
    (pathname) => {
      expect(isPathUnder(pathname, "/articles")).toBe(false);
    },
  );

  it("접두사만 같은 메뉴(/notice · /notices)를 구분한다", () => {
    expect(isPathUnder("/notices", "/notice")).toBe(false);
  });
});
