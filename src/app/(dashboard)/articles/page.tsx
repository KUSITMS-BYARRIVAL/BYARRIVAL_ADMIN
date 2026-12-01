import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header/page-header";

export const metadata: Metadata = {
  title: "기사 관리 | 도착까지 어드민",
};

// ADM-S02 기사 목록 — 본문(상태 탭 · 검색 · 표 · 페이지네이션)은 다음 작업
export default function ArticlesPage() {
  return (
    <div className="flex flex-col gap-[29px]">
      <PageHeader breadcrumb={["기사 관리", "목록"]} title="기사 관리" />
    </div>
  );
}
