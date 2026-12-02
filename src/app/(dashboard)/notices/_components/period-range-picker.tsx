"use client";

import { useEffect, useRef, useState } from "react";

import { Calendar } from "@/components/calendar/calendar";
import { isSameDay } from "@/utils/get-calendar-weeks";

import { MAX_PERIOD_DAYS } from "../_constants";

const DAY_MS = 24 * 60 * 60 * 1000;

type PeriodRangePickerProps = {
  onConfirm: (range: { from: Date; to: Date }) => void;
  onClose: () => void;
};

// 직접 선택: 시작일 → 종료일 순서로 고르고 [확인]. 오늘 이후와 최대 기간(92일)을 넘는 날은 고를 수 없다
export function PeriodRangePicker({
  onConfirm,
  onClose,
}: PeriodRangePickerProps) {
  const [from, setFrom] = useState<Date | null>(null);
  const [to, setTo] = useState<Date | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node))
        onCloseRef.current();
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onCloseRef.current();
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const today = new Date();

  function handleSelect(date: Date) {
    // 시작일만 고른 상태에서 그 뒤 날짜를 누르면 종료일, 아니면 시작일을 다시 고른다
    if (from && !to && date >= from) setTo(date);
    else {
      setFrom(date);
      setTo(null);
    }
  }

  function isDisabled(date: Date) {
    if (date > today) return true;
    if (!from || to) return false;
    return (
      date >= from &&
      date.getTime() - from.getTime() >= MAX_PERIOD_DAYS * DAY_MS
    );
  }

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-label="기간 직접 선택"
      className="absolute right-0 z-10 mt-[7px] flex flex-col gap-2.5 rounded-md border border-grey-200 bg-white p-[19px] shadow-[0_3.5px_9px_rgba(0,0,0,0.12)]"
    >
      <p className="text-[12px]/[1.4] text-tertiary">
        {from
          ? to
            ? "기간을 골랐어요"
            : "종료일을 골라 주세요"
          : "시작일을 골라 주세요"}
      </p>
      <Calendar
        initialMonth={today}
        isSelected={(date) =>
          (!!from && isSameDay(date, from)) ||
          (!!to && isSameDay(date, to)) ||
          (!!from && !!to && date > from && date < to)
        }
        isDisabled={isDisabled}
        onSelect={handleSelect}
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
