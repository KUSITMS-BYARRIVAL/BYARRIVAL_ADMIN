import { useMutation, useQueryClient } from "@tanstack/react-query";

import { memberService } from "@/apis/member-service";
import type { MemberDetail } from "@/types/member/member.types";

export function useReleaseMember() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: memberService.release,
    // 상세는 다시 조회하면 열람 기록이 또 남아 응답으로 고치고, 목록만 다시 불러온다
    onSuccess: (result) => {
      queryClient.setQueryData<MemberDetail>(
        ["member", "getMember", result.memberId],
        (detail) => detail && { ...detail, ...result },
      );
      return queryClient.invalidateQueries({
        queryKey: ["member", "getMembers"],
      });
    },
  });
}
