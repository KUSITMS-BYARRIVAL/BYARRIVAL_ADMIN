"use client";

import { useState } from "react";

import { EmptyState } from "@/components/empty-state/empty-state";
import { Pagination } from "@/components/pagination/pagination";
import { Toast } from "@/components/toast/toast";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/cn";
import { MEMBERS } from "@/mocks/members";
import type {
  MemberStatus,
  RestrictionPeriod,
  TravelType,
} from "@/types/member/member.types";
import { filterMembers } from "@/utils/filter-members";

import { PAGE_SIZE } from "../_constants";
import { MemberDrawer } from "./member-drawer";
import { ALL, MemberFilterBar } from "./member-filter-bar";
import { MemberTable } from "./member-table";
import { RestrictMemberDialog } from "./restrict-member-dialog";

const fakeRequest = () => new Promise((resolve) => setTimeout(resolve, 800));

// shortcut: 목데이터를 화면 상태로 들고 제한 · 해제를 흉내 내고, 종료일은 기간과 상관없이 고정 값이다.
// API 연동 때 Query 훅 · 서버 필터 · 페이지로 바꾸고 로딩(Skeleton) · 불러오기 실패(ErrorState) · 실패 토스트("실행하지 못했어요. 다시 시도해주세요") 연결
export function MemberListView() {
  const [members, setMembers] = useState(MEMBERS);
  const [query, setQuery] = useState("");
  const [travelType, setTravelType] = useState<TravelType | typeof ALL>(ALL);
  const [status, setStatus] = useState<MemberStatus | typeof ALL>(ALL);
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isRestrictOpen, setIsRestrictOpen] = useState(false);
  const [releasingId, setReleasingId] = useState<number | null>(null);
  const { message, showToast } = useToast();

  const filtered = filterMembers(members, {
    query,
    travelType: travelType === ALL ? null : travelType,
    status: status === ALL ? null : status,
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  // 제한 · 해제로 지금 필터에서 빠진 회원이면 드로어를 닫는다
  const selected = filtered.find(({ memberId }) => memberId === selectedId);

  // 필터가 바뀌면 첫 페이지 · 드로어 닫기 (다시 보이게 돼도 예전 선택이 저절로 열리지 않게)
  function updateFilter(update: () => void) {
    update();
    setPage(1);
    setSelectedId(null);
  }

  function updateStatus(
    memberId: number,
    next: MemberStatus,
    endsAt: string | null,
  ) {
    setMembers((items) =>
      items.map((item) =>
        item.memberId === memberId
          ? { ...item, status: next, restrictionEndsAt: endsAt }
          : item,
      ),
    );
  }

  async function handleRestrict(period: RestrictionPeriod) {
    if (!selected) return;
    await fakeRequest();
    updateStatus(
      selected.memberId,
      "RESTRICTED",
      period === "PERMANENT" ? null : "2026.11.17",
    );
    setIsRestrictOpen(false);
    showToast("이용을 제한했어요");
  }

  async function handleRelease() {
    if (!selected) return;
    const { memberId } = selected;
    setReleasingId(memberId);
    await fakeRequest();
    updateStatus(memberId, "NORMAL", null);
    setReleasingId((current) => (current === memberId ? null : current));
    showToast("이용 제한을 풀었어요");
  }

  return (
    // 드로어(400px)가 열려 있으면 목록이 그 밑에 가리지 않게 오른쪽을 비운다
    <div className={cn("flex flex-col gap-4", selected && "mr-[380px]")}>
      <MemberFilterBar
        query={query}
        travelType={travelType}
        status={status}
        total={filtered.length}
        onQueryChange={(next) => updateFilter(() => setQuery(next))}
        onTravelTypeChange={(next) => updateFilter(() => setTravelType(next))}
        onStatusChange={(next) => updateFilter(() => setStatus(next))}
      />

      <div className="overflow-hidden rounded-md border border-grey-200 bg-white">
        {pageItems.length > 0 ? (
          <MemberTable
            members={pageItems}
            selectedId={selected?.memberId ?? null}
            onSelect={setSelectedId}
          />
        ) : (
          <EmptyState title="검색 결과가 없어요" className="py-10" />
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-end">
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onChange={setPage}
          />
        </div>
      )}

      {selected && (
        <MemberDrawer
          member={selected}
          onClose={() => setSelectedId(null)}
          onRestrict={() => setIsRestrictOpen(true)}
          onRelease={handleRelease}
          isReleasing={releasingId === selected.memberId}
        />
      )}
      <RestrictMemberDialog
        open={isRestrictOpen}
        onClose={() => setIsRestrictOpen(false)}
        onConfirm={handleRestrict}
      />
      <Toast message={message} />
    </div>
  );
}
