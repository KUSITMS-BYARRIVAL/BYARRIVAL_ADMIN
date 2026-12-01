import type { Metadata } from "next";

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
        <EditorPickView />
      </div>
    </div>
  );
}
