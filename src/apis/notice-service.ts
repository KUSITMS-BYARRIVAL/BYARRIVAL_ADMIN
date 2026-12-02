import { baseApi } from "@/lib/api-client";
import type { ApiResponse } from "@/types/api";
import type {
  Broadcast,
  Estimate,
  NoticeKind,
  NoticeRequest,
  NoticeTarget,
  NoticeTestRequest,
  NoticeHistory,
} from "@/types/notice/notice.types";

// 메서드 이름은 Swagger operationId. springdoc이 붙인 중복 번호(_1 등)는 뺀다
export const noticeService = {
  create: async (body: NoticeRequest) => {
    const res = await baseApi.post<ApiResponse<Broadcast>>(
      "/notifications",
      body,
    );
    return res.data.data;
  },
  sendTest: async (body: NoticeTestRequest) => {
    const res = await baseApi.post<ApiResponse<unknown>>(
      "/notifications/test",
      body,
    );
    return res.data.data;
  },
  estimate: async (params: {
    kind: NoticeKind;
    target: NoticeTarget;
    scheduledAt?: string;
  }) => {
    const res = await baseApi.get<ApiResponse<Estimate>>(
      "/notifications/estimate",
      { params },
    );
    return res.data.data;
  },
  history: async (params: { from: string; to: string }) => {
    const res = await baseApi.get<ApiResponse<NoticeHistory>>(
      "/notifications/history",
      { params },
    );
    return res.data.data;
  },
};
