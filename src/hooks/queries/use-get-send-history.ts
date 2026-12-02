import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { noticeService } from "@/apis/notice-service";
import type { NoticeHistory } from "@/types/notice/notice.types";

export function useGetSendHistory(params: { from: string; to: string }) {
  return useQuery<NoticeHistory>({
    queryKey: ["notice", "history", params],
    queryFn: () => noticeService.history(params),
    // 기간을 바꾸는 동안 표가 비지 않게 이전 결과를 보여준다
    placeholderData: keepPreviousData,
  });
}
