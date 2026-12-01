"use client";

import { useState } from "react";

import { Dropdown } from "@/components/dropdown/dropdown";
import { EmptyState } from "@/components/empty-state/empty-state";
import { Pagination } from "@/components/pagination/pagination";
import { SearchField } from "@/components/search-field/search-field";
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

import { PAGE_SIZE, STATUS_LABEL, TRAVEL_TYPE_LABEL } from "../_constants";
import { MemberDrawer } from "./member-drawer";
import { MemberTable } from "./member-table";
import { RestrictMemberDialog } from "./restrict-member-dialog";

const ALL = "all";
const TRAVEL_TYPE_OPTIONS = [
  { value: ALL, label: "유형 전체" },
  ...(Object.keys(TRAVEL_TYPE_LABEL) as TravelType[]).map((value) => ({
    value,
    label: TRAVEL_TYPE_LABEL[value],
  })),
];
const STATUS_OPTIONS = [
  { value: ALL, label: "상태 전체" },
  ...(Object.keys(STATUS_LABEL) as MemberStatus[]).map((value) => ({
    value,
    label: STATUS_LABEL[value],
  })),
];

/** API 응답을 기다리는 척 (로딩 확인용) */
const fakeRequest = () => new Promise((resolve) => setTimeout(resolve, 800));

// ADM-S07 회원 관리: 검색 · 필터 · 목록 · 상세 드로어 · 이용 제한
// shortcut: 목데이터를 화면 상태로 들고 제한 · 해제를 흉내 낸다. API 연동 때 Query 훅 · 서버 필터 · 페이지로 바꾸고 로딩(Skeleton) · 불러오기 실패(ErrorState) 연결
export function MemberListView() {
  const [members, setMembers] = useState(MEMBERS);
  const [query, setQuery] = useState("");
  const [travelType, setTravelType] = useState<string>(ALL);
  const [status, setStatus] = useState<string>(ALL);
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isRestrictOpen, setIsRestrictOpen] = useState(false);
  const [isReleasing, setIsReleasing] = useState(false);
  const { message, showToast } = useToast();

  const filtered = filterMembers(members, {
    query,
    travelType: travelType === ALL ? null : (travelType as TravelType),
    status: status === ALL ? null : (status as MemberStatus),
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const selected = members.find(({ memberId }) => memberId === selectedId);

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

  // shortcut: 목데이터라 실패하지 않는다. API 연동 때 catch에서 "실행하지 못했어요. 다시 시도해주세요" 토스트 후 다시 throw (모달 · 입력값 유지)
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
    setIsReleasing(true);
    await fakeRequest();
    updateStatus(selected.memberId, "NORMAL", null);
    setIsReleasing(false);
    showToast("이용 제한을 풀었어요");
  }

  return (
    // 드로어(400px)가 열려 있으면 목록이 그 밑에 가리지 않게 오른쪽을 비운다
    <div className={cn("flex flex-col gap-4", selected && "mr-[380px]")}>
      <div className="flex items-center gap-2.5">
        <SearchField
          label="닉네임 · 회원번호 검색"
          placeholder="닉네임 · 회원번호 검색"
          className="w-[260px]"
          maxLength={30}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
        />
        <Dropdown
          label="유형"
          className="w-[120px]"
          options={TRAVEL_TYPE_OPTIONS}
          value={travelType}
          onChange={(next) => {
            setTravelType(next);
            setPage(1);
          }}
        />
        <Dropdown
          label="상태"
          className="w-[120px]"
          options={STATUS_OPTIONS}
          value={status}
          onChange={(next) => {
            setStatus(next);
            setPage(1);
          }}
        />
      </div>
      <p className="text-[12px]/[1.4] text-tertiary">
        총 {filtered.length.toLocaleString()}명 · 이메일 등 개인정보는
        마스킹돼요
      </p>

      <div className="overflow-hidden rounded-md border border-grey-200 bg-white">
        {pageItems.length > 0 ? (
          <MemberTable
            members={pageItems}
            selectedId={selectedId}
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
          isReleasing={isReleasing}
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
