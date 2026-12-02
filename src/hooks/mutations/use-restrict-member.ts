import { useMutation, useQueryClient } from "@tanstack/react-query";

import { memberService } from "@/apis/member-service";

export function useRestrictMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: memberService.restrict,
    // 목록의 상태 · 상세의 제한 정보가 함께 바뀐다
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["member"] }),
  });
}
