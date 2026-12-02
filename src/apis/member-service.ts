import { baseApi } from "@/lib/api-client";
import type { ApiResponse } from "@/types/api";
import type {
  MemberDetail,
  MemberList,
  MemberSearchRequest,
  RestrictionResult,
  RestrictRequest,
} from "@/types/member/member.types";

// 메서드 이름은 Swagger operationId
export const memberService = {
  getMembers: async (params: MemberSearchRequest) => {
    const res = await baseApi.get<ApiResponse<MemberList>>("/members", {
      params,
    });
    return res.data.data;
  },
  getMember: async (memberId: number) => {
    const res = await baseApi.get<ApiResponse<MemberDetail>>(
      `/members/${memberId}`,
    );
    return res.data.data;
  },
  restrict: async ({
    memberId,
    ...body
  }: RestrictRequest & { memberId: number }) => {
    const res = await baseApi.post<ApiResponse<RestrictionResult>>(
      `/members/${memberId}/restriction`,
      body,
    );
    return res.data.data;
  },
  release: async (memberId: number) => {
    const res = await baseApi.delete<ApiResponse<RestrictionResult>>(
      `/members/${memberId}/restriction`,
    );
    return res.data.data;
  },
};
