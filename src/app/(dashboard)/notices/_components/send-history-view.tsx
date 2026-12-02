"use client";

import { useState } from "react";

import { EmptyState } from "@/components/empty-state/empty-state";
import { ErrorState } from "@/components/error-state/error-state";
import { Pagination } from "@/components/pagination/pagination";
import { Skeleton } from "@/components/skeleton/skeleton";
import { useGetSendHistory } from "@/hooks/queries/use-get-send-history";
import type { HistoryKind } from "@/types/notice/notice.types";
import { getRecentRange } from "@/utils/get-period-range";
import { toServiceDate } from "@/utils/get-service-date-options";
import { toSendHistoryRows } from "@/utils/to-send-history-rows";

import { PAGE_SIZE } from "../_constants";
import { ALL, HistoryFilterBar, type Period } from "./history-filter-bar";
import { SendHistoryTable } from "./send-history-table";

// ADM-S06-2 발송 이력: 기간(기본 최근 30일)은 서버가 거르고, 유형 · 최신순 · 20건씩 나누기는 화면에서 한다
// (Swagger 이력 API는 기간만 받고 수동 발송 · 자동 알림을 따로 준다)
export function SendHistoryView() {
  const [kind, setKind] = useState<HistoryKind | typeof ALL>(ALL);
  const [period, setPeriod] = useState<Period>("30");
  const [customRange, setCustomRange] = useState<{ from: Date; to: Date }>();
  const [page, setPage] = useState(1);

  const range =
    period === "custom" && customRange
      ? customRange
      : getRecentRange(period === "custom" ? 30 : Number(period), new Date());
  // 날짜(KST)로 바꿔 보내므로 같은 날 안에서는 요청이 바뀌지 않는다
  const history = useGetSendHistory({
    from: toServiceDate(range.from),
    to: toServiceDate(range.to),
  });

  const filtered = history.data
    ? toSendHistoryRows(history.data, kind === ALL ? null : kind)
    : [];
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
        {history.isPending ? (
          <div className="flex flex-col gap-3 p-5">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-8 w-full" />
            ))}
          </div>
        ) : history.isError ? (
          <ErrorState onRetry={() => history.refetch()} className="py-10" />
        ) : pageItems.length > 0 ? (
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
