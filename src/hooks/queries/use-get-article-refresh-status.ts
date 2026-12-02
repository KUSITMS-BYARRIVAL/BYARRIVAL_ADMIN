import { useQuery, useQueryClient } from "@tanstack/react-query";

import { articleService } from "@/apis/article-service";
import type { BatchRefresh } from "@/types/article/article.types";

const QUERY_KEY = ["article", "getRefreshStatus"];
const POLL_MS = 10_000;

export function useGetArticleRefreshStatus() {
  const queryClient = useQueryClient();
  return useQuery<BatchRefresh>({
    queryKey: QUERY_KEY,
    queryFn: async () => {
      const prev = queryClient.getQueryData<BatchRefresh>(QUERY_KEY);
      const next = await articleService.getRefreshStatus();
      // 배치가 끝나면 다음 서비스일 기사 · 에디터 픽이 새로 만들어져 있다 (열어 둔 상세 · 필터 포함)
      if (prev?.status === "RUNNING" && next.status !== "RUNNING") {
        void queryClient.invalidateQueries({
          queryKey: ["article"],
          // 자기 자신은 빼야 지금 받는 응답이 취소되고 다시 조회되는 반복이 없다
          predicate: (query) => query.queryKey[1] !== "getRefreshStatus",
        });
        void queryClient.invalidateQueries({ queryKey: ["editor-pick"] });
      }
      return next;
    },
    // 배치는 백그라운드에서 돌아 끝날 때까지 상태를 다시 묻는다
    refetchInterval: (query) =>
      query.state.data?.status === "RUNNING" ? POLL_MS : false,
  });
}
