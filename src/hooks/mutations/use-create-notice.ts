import { useMutation, useQueryClient } from "@tanstack/react-query";

import { noticeService } from "@/apis/notice-service";

export function useCreateNotice() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: noticeService.create,
    // 발송 이력에 새 건이 생긴다
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["notice", "history"] }),
  });
}
