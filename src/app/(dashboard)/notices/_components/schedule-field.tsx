"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import chevronDown from "@/assets/images/chevron-down.svg";
import { Calendar } from "@/components/calendar/calendar";
import { cn } from "@/lib/cn";
import { formatNoticeTime } from "@/utils/format-notice-time";
import { isSameDay } from "@/utils/get-calendar-weeks";

const HOURS = Array.from({ length: 24 }, (_, hour) => hour);
const MINUTES = [0, 10, 20, 30, 40, 50];
const pad = (value: number) => String(value).padStart(2, "0");

type ScheduleFieldProps = {
  value: Date;
  onChange: (value: Date) => void;
  /** 있으면 테두리를 빨갛게 하고 아래에 보여준다 */
  error?: string;
};

// Figma 발송 시점(예약): 필드를 누르면 달력 · 시간이 열리고 [확인]으로 반영. 오늘 이전 날짜는 고를 수 없다
// shortcut: 기기 시간을 KST로 본다. 한국 밖에서 쓰면 서버 시각(KST)과 어긋날 수 있다
export function ScheduleField({ value, onChange, error }: ScheduleFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState(value);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      setIsOpen(false);
      triggerRef.current?.focus();
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [isOpen]);

  function open() {
    setDraft(value);
    setIsOpen(true);
  }

  function setDraftPart(part: { date?: Date; hour?: number; minute?: number }) {
    const next = new Date(part.date ?? draft);
    next.setHours(
      part.hour ?? draft.getHours(),
      part.minute ?? draft.getMinutes(),
      0,
      0,
    );
    setDraft(next);
  }

  function confirm() {
    onChange(draft);
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={`예약 시각 ${formatNoticeTime(value, "schedule")} KST`}
        aria-expanded={isOpen}
        onClick={() => (isOpen ? setIsOpen(false) : open())}
        className={cn(
          "flex h-11 w-[240px] items-center justify-between rounded-[12px] border border-grey-200 bg-white px-3.5 text-[14px]/[1.4]",
          error && "border-red-200",
        )}
      >
        {formatNoticeTime(value, "schedule")} KST
        <Image src={chevronDown} alt="" width={12} height={12} />
      </button>
      {isOpen && (
        <div
          role="dialog"
          aria-label="예약 시각 선택"
          className="absolute left-0 z-10 mt-[7px] flex flex-col gap-2.5 rounded-md border border-grey-200 bg-white p-[19px] shadow-[0_3.5px_9px_rgba(0,0,0,0.12)]"
        >
          <Calendar
            initialMonth={draft}
            isSelected={(date) => isSameDay(date, draft)}
            isDisabled={(date) => date < today}
            onSelect={(date) => setDraftPart({ date })}
          />
          <div className="flex items-center gap-2 text-[13px]/[1.4]">
            <span className="font-bold">시간</span>
            <TimeSelect
              label="시"
              options={HOURS}
              value={draft.getHours()}
              onChange={(hour) => setDraftPart({ hour })}
            />
            :
            <TimeSelect
              label="분"
              options={MINUTES}
              value={draft.getMinutes()}
              onChange={(minute) => setDraftPart({ minute })}
            />
          </div>
          <button
            type="button"
            onClick={confirm}
            className="self-start rounded-[9px] bg-btn-brand px-[19px] py-[7px] text-[13px]/[1.4] font-bold text-on-fill-default"
          >
            확인
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-2 text-[12px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function TimeSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: number[];
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      className="rounded-[8px] border border-default px-2.5 py-1.5 text-secondary"
    >
      {/* 10분 단위가 아닌 기존 값도 보이게 남겨 둔다 */}
      {[...new Set([...options, value])]
        .sort((a, b) => a - b)
        .map((option) => (
          <option key={option} value={option}>
            {pad(option)}
          </option>
        ))}
    </select>
  );
}
