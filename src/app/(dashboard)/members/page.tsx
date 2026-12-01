import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header/page-header";

import { MemberListView } from "./_components/member-list-view";

export const metadata: Metadata = {
  title: "회원 관리 | 도착까지 어드민",
};

// ADM-S07 회원 관리
export default function MembersPage() {
  return (
    <div className="flex flex-col gap-[29px]">
      <PageHeader breadcrumb={["회원 관리", "목록"]} title="회원 관리" />
      <MemberListView />
    </div>
  );
}
