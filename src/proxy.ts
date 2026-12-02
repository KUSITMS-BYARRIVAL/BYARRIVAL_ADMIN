import { NextResponse, type NextRequest } from "next/server";

// 개발 서버(npm run dev)에서만: 브라우저가 붙인 Origin(localhost)을 빼고 API 서버로 넘긴다
// 운영 서버는 운영 어드민 주소만 허용해 localhost Origin이면 403. 운영 허용 목록에 localhost를 넣지 않으려는 것 (백엔드 합의)
// 서버끼리 보내는 요청이라 curl · Postman과 같다. 배포에서는 Origin을 그대로 넘겨 백엔드 검사를 받는다
export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") return NextResponse.next();
  const headers = new Headers(request.headers);
  headers.delete("origin");
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: "/api/admin/:path*" };
