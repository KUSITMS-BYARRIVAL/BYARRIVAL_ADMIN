"use client";

import { useState } from "react";

import { ChipGroup } from "@/components/chip-group/chip-group";
import { Dropdown } from "@/components/dropdown/dropdown";
import { EmptyState } from "@/components/empty-state/empty-state";
import { Pagination } from "@/components/pagination/pagination";
import { SEND_HISTORY } from "@/mocks/notices";
import type { HistoryKind } from "@/types/notice/notice.types";
import { filterSendHistory } from "@/utils/filter-send-history";
import { formatNoticeTime } from "@/utils/format-notice-time";

import { KIND_LABEL, PAGE_SIZE, PERIOD_OPTIONS } from "../_constants";
import { PeriodRangePicker } from "./period-range-picker";
import { SendHistoryTable } from "./send-history-table";

type Period = (typeof PERIOD_OPTIONS)[number]["value"];
const ALL = "all";
const KINDS: (HistoryKind | typeof ALL)[] = [ALL, "NOTICE", "EVENT", "AUTO"];

function daysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

// ADM-S06-2 발송 이력: 유형 · 기간(기본 최근 30일) · 최신순 목록 · 20건씩
// shortcut: 목데이터를 화면에서 거른다. API 연동 때 기간(from · to)으로 조회하고 로딩(Skeleton) · 불러오기 실패(ErrorState) 연결
export function SendHistoryView() {
  const [kind, setKind] = useState<HistoryKind | typeof ALL>(ALL);
  const [period, setPeriod] = useState<Period>("30");
  const [customRange, setCustomRange] = useState<{ from: Date; to: Date }>();
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [page, setPage] = useState(1);

  const range =
    period === "custom" && customRange
      ? customRange
      : {
          from: daysAgo(Number(period === "custom" ? 30 : period)),
          to: new Date(),
        };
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
  const periodOptions = PERIOD_OPTIONS.map((option) =>
    option.value === "custom" && customRange
      ? {
          ...option,
          label: `${formatNoticeTime(customRange.from, "day")} ~ ${formatNoticeTime(customRange.to, "day")}`,
        }
      : option,
  );

  return (
    <>
      <div className="flex items-center justify-between">
        <ChipGroup
          label="유형"
          value={kind}
          onChange={(next) => {
            setKind(next);
            setPage(1);
          }}
          options={KINDS.map((value) => ({
            value,
            label: value === ALL ? "전체" : KIND_LABEL[value],
          }))}
        />
        <div className="relative">
          <Dropdown
            label="기간"
            options={periodOptions}
            value={period}
            onChange={(next) => {
              if (next === "custom") {
                setIsPickerOpen(true);
                return;
              }
              setPeriod(next);
              setPage(1);
            }}
          />
          {isPickerOpen && (
            <PeriodRangePicker
              onClose={() => setIsPickerOpen(false)}
              onConfirm={(next) => {
                setCustomRange(next);
                setPeriod("custom");
                setPage(1);
                setIsPickerOpen(false);
              }}
            />
          )}
        </div>
      </div>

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
