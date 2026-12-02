"use client";

import { useEffect, useRef, useState } from "react";

import { Calendar } from "@/components/calendar/calendar";
import { useDismiss } from "@/hooks/use-dismiss";
import {
  isPeriodDateDisabled,
  selectPeriodDate,
  type PeriodRange,
} from "@/utils/get-period-range";
import { isSameDay } from "@/utils/is-same-day";

import { MAX_PERIOD_DAYS } from "../_constants";

type PeriodRangePickerProps = {
  onConfirm: (range: { from: Date; to: Date }) => void;
  onClose: () => void;
};

// 직접 선택: 시작일 → 종료일 순서로 고르고 [확인]. 열리면 패널로, 닫히면 연 곳(기간 필드)으로 포커스
export function PeriodRangePicker({
  onConfirm,
  onClose,
}: PeriodRangePickerProps) {
  const [range, setRange] = useState<PeriodRange>({ from: null, to: null });
  const rootRef = useRef<HTMLDivElement>(null);
  const { from, to } = range;

  useDismiss(rootRef, onClose);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    rootRef.current?.focus();
    return () => {
      // 패널 안에서 닫혀 포커스를 잃었을 때만 되돌린다
      const isFocusLost =
        !document.activeElement || document.activeElement === document.body;
      if (isFocusLost && opener?.isConnected) opener.focus();
    };
  }, []);

  const today = new Date();

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="기간 직접 선택"
      tabIndex={-1}
      className="absolute right-0 z-10 mt-[7px] flex flex-col gap-2.5 rounded-md border border-grey-200 bg-white p-[19px] shadow-[0_3.5px_9px_rgba(0,0,0,0.12)] outline-hidden"
    >
      <p aria-live="polite" className="text-[12px]/[1.4] text-tertiary">
        {from
          ? to
            ? "기간을 골랐어요"
            : "종료일을 골라 주세요"
          : "시작일을 골라 주세요"}
      </p>
      <Calendar
        initialMonth={today}
        isSelected={(date) =>
          (!!from && isSameDay(date, from)) || (!!to && isSameDay(date, to))
        }
        isInRange={(date) => !!from && !!to && date > from && date < to}
        isDisabled={(date) =>
          isPeriodDateDisabled(range, date, today, MAX_PERIOD_DAYS)
        }
        onSelect={(date) => setRange((prev) => selectPeriodDate(prev, date))}
      />
      <button
        type="button"
        disabled={!from || !to}
        onClick={() => from && to && onConfirm({ from, to })}
        className="self-start rounded-[9px] bg-btn-brand px-[19px] py-[7px] text-[13px]/[1.4] font-bold text-on-fill-default disabled:bg-btn-disabled disabled:text-tertiary"
      >
        확인
      </button>
    </div>
  );
}
