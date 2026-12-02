import { useMutation, useQueryClient } from "@tanstack/react-query";

import { articleService } from "@/apis/article-service";

export function useRefreshArticles() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: articleService.refresh,
    // 응답이 곧 RUNNING 상태라 바로 넣어 버튼을 막고 진행 상태 조회를 시작한다
    onSuccess: (status) =>
      queryClient.setQueryData(["article", "getRefreshStatus"], status),
  });
}
