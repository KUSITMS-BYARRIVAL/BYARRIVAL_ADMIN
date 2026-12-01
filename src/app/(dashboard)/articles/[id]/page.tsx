import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHeader } from "@/components/page-header/page-header";

import { ArticleDetailView } from "./_components/article-detail-view";

export const metadata: Metadata = {
  title: "기사 상세 | 도착까지 어드민",
};

// ADM-S03 기사 상세. 내용은 브라우저에서 조회한다 (로그인 쿠키가 API 서버 주소에 있어서)
export default function ArticleDetailPage({
  params,
}: PageProps<"/articles/[id]">) {
  return (
    <div className="flex flex-col gap-[29px]">
      <PageHeader breadcrumb={["기사 관리", "상세"]} title="기사 상세" />
      <div className="flex flex-col gap-4">
        {/* 주소의 id는 요청 때 정해져 미리 그릴 수 없으므로 Suspense가 필요하다 */}
        <Suspense>
          <ArticleDetailView params={params} />
        </Suspense>
      </div>
    </div>
  );
}
