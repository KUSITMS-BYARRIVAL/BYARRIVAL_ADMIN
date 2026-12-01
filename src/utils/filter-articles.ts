import type { Article, ArticleStatus } from "@/types/article/article.types";

export type ArticleFilter = {
  /** "all"이면 상태를 보지 않는다 */
  status: ArticleStatus | "all";
  /** 제목에 포함되는 글자 (앞뒤 공백 무시, 대소문자 무시) */
  query: string;
  /** null이면 카테고리 전체 */
  category: string | null;
};

export function filterArticles(articles: Article[], filter: ArticleFilter) {
  const query = filter.query.trim().toLowerCase();
  return articles.filter(
    (article) =>
      (filter.status === "all" || article.status === filter.status) &&
      (!query || article.title.toLowerCase().includes(query)) &&
      (!filter.category || article.category === filter.category),
  );
}

/** 상태 탭의 건수 (전체 · 노출 중 · 숨김 · 오류) */
export function countByStatus(articles: Article[]) {
  const counts = { all: articles.length, visible: 0, hidden: 0, error: 0 };
  for (const article of articles) counts[article.status] += 1;
  return counts;
}
