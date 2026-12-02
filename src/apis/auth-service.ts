import { baseApi } from "@/lib/api-client";
import type { ApiResponse } from "@/types/api";
import type { AdminLoginRequest, AdminResponse } from "@/types/auth/auth.types";

// 메서드 이름은 Swagger operationId. springdoc이 붙인 중복 번호(_1 등)는 뺀다
export const authService = {
  login: async (body: AdminLoginRequest) => {
    const res = await baseApi.post<ApiResponse<AdminResponse>>(
      "/auth/login",
      body,
    );
    return res.data.data;
  },
  me: async () => {
    const res = await baseApi.get<ApiResponse<AdminResponse>>("/auth/me");
    return res.data.data;
  },
  logout: async () => {
    const res = await baseApi.post<ApiResponse<null>>("/auth/logout");
    return res.data.data;
  },
};
