import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHeader } from "@/components/page-header/page-header";

import { EditorPickView } from "./_components/editor-pick-view";

export const metadata: Metadata = {
  title: "에디터 픽 | 도착까지 어드민",
};

// ADM-S05 에디터 픽
export default function EditorPicksPage() {
  return (
    <div className="flex flex-col gap-[29px]">
      <PageHeader breadcrumb={["에디터 픽", "스몰토크"]} title="에디터 픽" />
      <div className="flex flex-col gap-4">
        {/* 오늘 날짜로 노출일을 정하므로 미리 그리지 않고 요청 때 그린다 */}
        <Suspense>
          <EditorPickView />
        </Suspense>
      </div>
    </div>
  );
}
