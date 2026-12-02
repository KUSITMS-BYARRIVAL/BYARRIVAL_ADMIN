import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { memberService } from "@/apis/member-service";
import type {
  MemberList,
  MemberSearchRequest,
} from "@/types/member/member.types";

export function useGetMembers(params: MemberSearchRequest) {
  return useQuery<MemberList>({
    queryKey: ["member", "getMembers", params],
    queryFn: () => memberService.getMembers(params),
    // 검색 · 페이지를 바꾸는 동안 표가 비지 않게 이전 결과를 보여준다
    placeholderData: keepPreviousData,
  });
}
