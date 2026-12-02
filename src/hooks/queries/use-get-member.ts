import { useQuery } from "@tanstack/react-query";

import { memberService } from "@/apis/member-service";
import type { MemberDetail } from "@/types/member/member.types";

// 조회할 때마다 서버가 개인정보 열람 기록을 남긴다 (Swagger)
export function useGetMember(memberId: number) {
  return useQuery<MemberDetail>({
    queryKey: ["member", "getMember", memberId],
    queryFn: () => memberService.getMember(memberId),
  });
}
