import { useQuery } from "@tanstack/react-query";

import { articleService } from "@/apis/article-service";
import type { ArticleDetail } from "@/types/article/article.types";

export function useGetArticle(articleId: number) {
  return useQuery<ArticleDetail>({
    queryKey: ["article", "getArticle", articleId],
    queryFn: () => articleService.getArticle(articleId),
  });
}
