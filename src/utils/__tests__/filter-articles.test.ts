import type { Article } from "@/types/article/article.types";

import { countByStatus, filterArticles } from "../filter-articles";

function article(overrides: Partial<Article>): Article {
  return {
    id: "1",
    title: "기사",
    press: "A경제",
    category: "경제·금융",
    difficulty: "EASY",
    collectedAt: "11/10 06:12",
    views: null,
    steps: { collect: "done", summary: "done", quiz: "done" },
    status: "visible",
    ...overrides,
  };
}

const ARTICLES = [
  article({ id: "1", title: "한국은행, 기준금리 동결" }),
  article({ id: "2", title: "AI 규제안 국회 문턱", category: "정치·사회" }),
  article({
    id: "3",
    title: "가을 장마 끝",
    category: "과학·환경",
    status: "error",
  }),
  article({ id: "4", title: "신작 영화 논란", status: "hidden" }),
];

const ALL = { status: "all", query: "", category: null } as const;

describe("filterArticles", () => {
  it("조건이 없으면 전부", () => {
    expect(filterArticles(ARTICLES, ALL)).toHaveLength(4);
  });

  it("상태 · 카테고리를 함께 거른다", () => {
    expect(
      filterArticles(ARTICLES, {
        ...ALL,
        status: "error",
        category: "과학·환경",
      }).map(({ id }) => id),
    ).toEqual(["3"]);
    expect(
      filterArticles(ARTICLES, { ...ALL, status: "visible" }).map(
        ({ id }) => id,
      ),
    ).toEqual(["1", "2"]);
  });

  it("제목 검색은 앞뒤 공백 · 대소문자를 무시한다", () => {
    expect(
      filterArticles(ARTICLES, { ...ALL, query: "  ai 규제 " }).map(
        ({ id }) => id,
      ),
    ).toEqual(["2"]);
  });
});

describe("countByStatus", () => {
  it("상태별 건수를 센다", () => {
    expect(countByStatus(ARTICLES)).toEqual({
      all: 4,
      visible: 2,
      hidden: 1,
      error: 1,
    });
  });

  it("기사가 없으면 모두 0", () => {
    expect(countByStatus([])).toEqual({
      all: 0,
      visible: 0,
      hidden: 0,
      error: 0,
    });
  });
});
