"use client";

import { useState } from "react";

import { EmptyState } from "@/components/empty-state/empty-state";
import { ErrorState } from "@/components/error-state/error-state";
import { Pagination } from "@/components/pagination/pagination";
import { Skeleton } from "@/components/skeleton/skeleton";
import { Toast } from "@/components/toast/toast";
import { useReleaseMember } from "@/hooks/mutations/use-release-member";
import { useRestrictMember } from "@/hooks/mutations/use-restrict-member";
import { useGetMembers } from "@/hooks/queries/use-get-members";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/cn";
import { ApiError } from "@/types/api";
import type {
  MemberStatus,
  RestrictionPeriod,
  TravelType,
} from "@/types/member/member.types";

import { MemberDrawer } from "./member-drawer";
import { ALL, MemberFilterBar } from "./member-filter-bar";
import { MemberTable } from "./member-table";
import { RestrictMemberDialog } from "./restrict-member-dialog";

const ACTION_FAILED = "실행하지 못했어요. 다시 시도해주세요";

// 검색 · 필터 · 페이지는 서버에서 거른다
export function MemberListView() {
  const [query, setQuery] = useState("");
  const [travelType, setTravelType] = useState<TravelType | typeof ALL>(ALL);
  const [status, setStatus] = useState<MemberStatus | typeof ALL>(ALL);
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isRestrictOpen, setIsRestrictOpen] = useState(false);
  const { message, showToast } = useToast();

  const keyword = useDebouncedValue(query.trim().replace(/^#/, ""));
  const list = useGetMembers({
    keyword: keyword || undefined,
    travelType: travelType === ALL ? undefined : travelType,
    status: status === ALL ? undefined : status,
    page,
  });
  const restrictMember = useRestrictMember();
  const releaseMember = useReleaseMember();

  const members = list.data?.members ?? [];
  const totalPages = Math.max(1, list.data?.totalPages ?? 1);
  // 제한 · 해제로 지금 필터에서 빠진 회원이면 드로어를 닫는다
  const selected = members.find(({ memberId }) => memberId === selectedId);

  // 필터 · 페이지가 바뀌면 드로어를 닫는다 (다시 보이게 돼도 예전 선택이 저절로 열리지 않게)
  function updateView(update: () => void, nextPage = 1) {
    update();
    setPage(nextPage);
    setSelectedId(null);
  }

  // 실패하면 토스트 후 다시 throw — 모달은 열린 채 입력값을 유지한다
  async function handleRestrict(period: RestrictionPeriod, reason: string) {
    if (!selected) return;
    try {
      await restrictMember.mutateAsync({
        memberId: selected.memberId,
        period,
        reason,
      });
      setIsRestrictOpen(false);
      showToast("이용을 제한했어요");
    } catch (error) {
      // 다른 운영자가 먼저 제한한 경우: 모달을 닫는다 (최신 상태는 훅이 다시 불러온다)
      if (
        error instanceof ApiError &&
        error.code === "ADMIN_MEMBER_ALREADY_RESTRICTED"
      ) {
        setIsRestrictOpen(false);
        showToast("이미 이용 제한 중인 회원이에요");
        return;
      }
      showToast(ACTION_FAILED);
      throw error;
    }
  }

  function handleRelease() {
    if (!selected) return;
    releaseMember.mutate(selected.memberId, {
      onSuccess: () => showToast("이용 제한을 풀었어요"),
      onError: () => showToast(ACTION_FAILED),
    });
  }

  return (
    // 드로어(400px)가 열려 있으면 목록이 그 밑에 가리지 않게 오른쪽을 비운다
    <div className={cn("flex flex-col gap-4", selected && "mr-[380px]")}>
      <MemberFilterBar
        query={query}
        travelType={travelType}
        status={status}
        total={list.data?.totalElements ?? 0}
        onQueryChange={(next) => updateView(() => setQuery(next))}
        onTravelTypeChange={(next) => updateView(() => setTravelType(next))}
        onStatusChange={(next) => updateView(() => setStatus(next))}
      />

      <div className="overflow-hidden rounded-md border border-grey-200 bg-white">
        {list.isPending ? (
          <div className="flex flex-col gap-3 p-5">
            {Array.from({ length: 5 }, (_, index) => (
              <Skeleton key={index} className="h-10 w-full" />
            ))}
          </div>
        ) : list.isError ? (
          <ErrorState onRetry={() => list.refetch()} className="py-10" />
        ) : members.length > 0 ? (
          <MemberTable
            members={members}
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
            page={page}
            totalPages={totalPages}
            onChange={(next) => updateView(() => {}, next)}
          />
        </div>
      )}

      {selected && (
        <MemberDrawer
          member={selected}
          onClose={() => setSelectedId(null)}
          onRestrict={() => setIsRestrictOpen(true)}
          onRelease={handleRelease}
          isReleasing={
            releaseMember.isPending &&
            releaseMember.variables === selected.memberId
          }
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
