import axios from "axios";

import { toApiError } from "@/types/api";

// 값이 없으면 "undefined/api/admin"으로 요청이 나가 원인을 찾기 어려우므로 시작 시점에 바로 알린다
if (!process.env.NEXT_PUBLIC_API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL이 .env.local에 없습니다.");
}

export const baseApi = axios.create({
  // .env에는 호스트만 두고 Swagger 경로의 공통 접두사는 여기서 붙인다
  baseURL: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/admin`,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
  // 로그인 토큰이 HttpOnly 쿠키라 다른 주소(API 서버)로도 쿠키를 같이 보낸다
  withCredentials: true,
});

baseApi.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject(toApiError(error)),
);
