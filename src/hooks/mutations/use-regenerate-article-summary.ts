import { useMutation, useQueryClient } from "@tanstack/react-query";

import { articleService } from "@/apis/article-service";

export function useRegenerateArticleSummary() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: articleService.regenerateSummary,
    // 목록(탭 건수) · 상세 · 에디터 픽 후보가 함께 바뀐다
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["article"] }),
        queryClient.invalidateQueries({ queryKey: ["editor-pick"] }),
      ]),
  });
}
