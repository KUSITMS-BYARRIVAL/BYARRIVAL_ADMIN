import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHeader } from "@/components/page-header/page-header";

import { NoticeTabs, NoticeTabsFallback } from "./_components/notice-tabs";

export const metadata: Metadata = {
  title: "알림·공지 | 도착까지 어드민",
};

// ADM-S06 알림·공지 공통: 제목 · 탭. 탭마다 페이지가 있다
export default function NoticesLayout({ children }: LayoutProps<"/notices">) {
  return (
    <div className="flex flex-col">
      <PageHeader breadcrumb={["알림·공지"]} title="알림·공지 발송" />
      {/* 첫 탭 글자를 제목과 맞추려고 탭 안쪽 여백만큼 왼쪽으로 뺀다 */}
      <div className="mt-2.5 -ml-4">
        <Suspense fallback={<NoticeTabsFallback />}>
          <NoticeTabs />
        </Suspense>
      </div>
      <div className="mt-3 flex flex-col gap-4">{children}</div>
    </div>
  );
}
