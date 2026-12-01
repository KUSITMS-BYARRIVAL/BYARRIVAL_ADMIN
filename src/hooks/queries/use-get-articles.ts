import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { articleService } from "@/apis/article-service";
import type {
  ArticleList,
  ArticleSearchRequest,
} from "@/types/article/article.types";

export function useGetArticles(params: ArticleSearchRequest) {
  return useQuery<ArticleList>({
    queryKey: ["article", "getArticles", params],
    queryFn: () => articleService.getArticles(params),
    // 탭 · 페이지를 바꾸는 동안 표가 비지 않게 이전 결과를 보여준다
    placeholderData: keepPreviousData,
  });
}
