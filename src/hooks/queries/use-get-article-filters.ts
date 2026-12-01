import { useQuery } from "@tanstack/react-query";

import { articleService } from "@/apis/article-service";
import type { ArticleFilters } from "@/types/article/article.types";

export function useGetArticleFilters() {
  return useQuery<ArticleFilters>({
    queryKey: ["article", "getFilters"],
    queryFn: articleService.getFilters,
    staleTime: Infinity,
  });
}
