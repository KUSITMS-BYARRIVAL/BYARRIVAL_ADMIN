import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 브라우저는 어드민과 같은 주소로만 요청하고 Next 서버가 API 서버로 넘긴다
  // → CORS가 필요 없고, 백엔드 쿠키(SameSite=Lax)도 그대로 실린다
  async rewrites() {
    // 값이 없으면 목적지가 "undefined/api/admin"이 되어 원인을 찾기 어려우므로 dev · build 시작 때 바로 알린다
    // (jest · typegen도 이 파일을 읽어서 바깥이 아니라 여기서 검사한다)
    const apiBaseUrl = process.env.API_BASE_URL;
    if (!apiBaseUrl) throw new Error("API_BASE_URL이 .env.local에 없습니다.");
    return [
      {
        source: "/api/admin/:path*",
        destination: `${apiBaseUrl}/api/admin/:path*`,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
