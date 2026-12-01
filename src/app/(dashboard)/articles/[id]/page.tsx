import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/page-header/page-header";
import { ARTICLES, getArticleDetail } from "@/mocks/articles";

import { ArticleDetailView } from "./_components/article-detail-view";

export const metadata: Metadata = {
  title: "기사 상세 | 도착까지 어드민",
};

// shortcut: 목데이터 기사만 미리 만든다. API 연동 때 요청 시점 조회로 바꾸고 이 함수를 지운다
export function generateStaticParams() {
  return ARTICLES.map(({ id }) => ({ id }));
}

// ADM-S03 기사 상세
export default async function ArticleDetailPage({
  params,
}: PageProps<"/articles/[id]">) {
  const { id } = await params;
  const article = getArticleDetail(id);
  if (!article) notFound();

  return (
    <div className="flex flex-col gap-[29px]">
      <PageHeader breadcrumb={["기사 관리", "상세"]} title="기사 상세" />
      <div className="flex flex-col gap-4">
        <ArticleDetailView article={article} />
      </div>
    </div>
  );
}
