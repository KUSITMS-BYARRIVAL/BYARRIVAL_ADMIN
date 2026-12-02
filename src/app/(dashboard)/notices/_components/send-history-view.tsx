"use client";

import { useState } from "react";

import { EmptyState } from "@/components/empty-state/empty-state";
import { Pagination } from "@/components/pagination/pagination";
import { SEND_HISTORY } from "@/mocks/notices";
import type { HistoryKind } from "@/types/notice/notice.types";
import { filterSendHistory } from "@/utils/filter-send-history";
import { getRecentRange } from "@/utils/get-period-range";

import { PAGE_SIZE } from "../_constants";
import { ALL, HistoryFilterBar, type Period } from "./history-filter-bar";
import { SendHistoryTable } from "./send-history-table";

// ADM-S06-2 발송 이력: 유형 · 기간(기본 최근 30일) · 최신순 목록 · 20건씩
// shortcut: 목데이터를 화면에서 거른다. API 연동 때 기간(from · to)으로 조회하고 로딩(Skeleton) · 불러오기 실패(ErrorState) 연결
export function SendHistoryView() {
  const [kind, setKind] = useState<HistoryKind | typeof ALL>(ALL);
  const [period, setPeriod] = useState<Period>("30");
  const [customRange, setCustomRange] = useState<{ from: Date; to: Date }>();
  const [page, setPage] = useState(1);

  const range =
    period === "custom" && customRange
      ? customRange
      : getRecentRange(period === "custom" ? 30 : Number(period), new Date());
  const filtered = filterSendHistory(SEND_HISTORY, {
    kind: kind === ALL ? null : kind,
    ...range,
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <>
      <HistoryFilterBar
        kind={kind}
        period={period}
        customRange={customRange}
        onKindChange={(next) => {
          setKind(next);
          setPage(1);
        }}
        onPeriodChange={(next, nextRange) => {
          setPeriod(next);
          if (nextRange) setCustomRange(nextRange);
          setPage(1);
        }}
      />

      <div className="overflow-hidden rounded-md border border-grey-200 bg-white">
        {pageItems.length > 0 ? (
          <SendHistoryTable items={pageItems} />
        ) : (
          <EmptyState title="발송 이력이 없어요" className="py-[100px]" />
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onChange={setPage}
          />
        </div>
      )}
    </>
  );
}
