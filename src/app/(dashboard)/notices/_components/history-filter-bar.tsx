"use client";

import { useState } from "react";

import { ChipGroup } from "@/components/chip-group/chip-group";
import { Dropdown } from "@/components/dropdown/dropdown";
import type { HistoryKind } from "@/types/notice/notice.types";
import { formatNoticeTime } from "@/utils/format-notice-time";

import { KIND_LABEL, PERIOD_OPTIONS } from "../_constants";
import { PeriodRangePicker } from "./period-range-picker";

export type Period = (typeof PERIOD_OPTIONS)[number]["value"];
export const ALL = "all";
const KINDS: (HistoryKind | typeof ALL)[] = [ALL, "NOTICE", "EVENT", "AUTO"];

type HistoryFilterBarProps = {
  kind: HistoryKind | typeof ALL;
  period: Period;
  customRange?: { from: Date; to: Date };
  onKindChange: (kind: HistoryKind | typeof ALL) => void;
  onPeriodChange: (
    period: Period,
    customRange?: { from: Date; to: Date },
  ) => void;
};

// 유형 칩 + 기간. "직접 선택"을 고르면 달력이 열리고, 확인 전까지 기존 기간을 유지한다
export function HistoryFilterBar({
  kind,
  period,
  customRange,
  onKindChange,
  onPeriodChange,
}: HistoryFilterBarProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const periodOptions = PERIOD_OPTIONS.map((option) =>
    option.value === "custom" && customRange
      ? {
          ...option,
          label: `${formatNoticeTime(customRange.from, "day")} ~ ${formatNoticeTime(customRange.to, "day")}`,
        }
      : option,
  );

  return (
    <div className="flex items-center justify-between">
      <ChipGroup
        label="유형"
        value={kind}
        onChange={onKindChange}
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
            if (next === "custom") setIsPickerOpen(true);
            else onPeriodChange(next);
          }}
        />
        {isPickerOpen && (
          <PeriodRangePicker
            onClose={() => setIsPickerOpen(false)}
            onConfirm={(range) => {
              onPeriodChange("custom", range);
              setIsPickerOpen(false);
            }}
          />
        )}
      </div>
    </div>
  );
}
