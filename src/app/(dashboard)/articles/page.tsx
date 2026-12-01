import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header/page-header";

import { ArticleListView } from "./_components/article-list-view";

export const metadata: Metadata = {
  title: "기사 관리 | 도착까지 어드민",
};

// ADM-S02 기사 목록
export default function ArticlesPage() {
  return (
    <div className="flex flex-col gap-[29px]">
      <PageHeader breadcrumb={["기사 관리", "목록"]} title="기사 관리" />
      <div className="flex flex-col gap-4">
        <ArticleListView />
      </div>
    </div>
  );
}
