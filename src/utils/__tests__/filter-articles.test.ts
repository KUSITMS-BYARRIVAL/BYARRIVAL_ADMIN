import { ARTICLES } from "@/mocks/articles";

import { countByStatus, filterArticles } from "../filter-articles";

const ALL = { status: "all", query: "", category: null } as const;

describe("filterArticles", () => {
  it("조건이 없으면 전부", () => {
    expect(filterArticles(ARTICLES, ALL)).toHaveLength(ARTICLES.length);
  });

  it("상태 · 카테고리로 거른다", () => {
    const result = filterArticles(ARTICLES, {
      ...ALL,
      status: "error",
      category: "과학·환경",
    });
    expect(result.map(({ id }) => id)).toEqual(["5"]);
  });

  it("제목 검색은 앞뒤 공백 · 대소문자를 무시한다", () => {
    expect(
      filterArticles(ARTICLES, { ...ALL, query: "  ai 규제 " }).map(
        ({ id }) => id,
      ),
    ).toEqual(["4"]);
  });
});

describe("countByStatus", () => {
  it("상태별 건수를 센다", () => {
    expect(countByStatus(ARTICLES)).toEqual({
      all: 8,
      visible: 4,
      hidden: 1,
      error: 3,
    });
  });
});
