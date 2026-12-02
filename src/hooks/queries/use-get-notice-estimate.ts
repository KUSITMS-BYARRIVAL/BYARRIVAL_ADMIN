import { useQuery } from "@tanstack/react-query";

import { noticeService } from "@/apis/notice-service";
import type {
  Estimate,
  NoticeKind,
  NoticeTarget,
} from "@/types/notice/notice.types";

// 발송 확인 Alert이 열릴 때만 센다 (보내는 시각 · 유형에 따라 인원이 달라진다)
export function useGetNoticeEstimate(
  params: { kind: NoticeKind; target: NoticeTarget; scheduledAt?: string },
  enabled: boolean,
) {
  return useQuery<Estimate>({
    queryKey: ["notice", "estimate", params],
    queryFn: () => noticeService.estimate(params),
    enabled,
    staleTime: 0,
  });
}
