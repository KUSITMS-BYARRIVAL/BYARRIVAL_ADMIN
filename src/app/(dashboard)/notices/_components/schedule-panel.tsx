"use client";

import { useEffect, useRef, useState } from "react";

import { Calendar } from "@/components/calendar/calendar";
import { isSameDay } from "@/utils/is-same-day";

const HOURS = Array.from({ length: 24 }, (_, hour) => hour);
const MINUTES = [0, 10, 20, 30, 40, 50];
const pad = (value: number) => String(value).padStart(2, "0");

type SchedulePanelProps = {
  initialValue: Date;
  onConfirm: (value: Date) => void;
};

// 예약 시각 고르기: 달력(오늘 이전 불가) · 시 · 분(10분 단위) → [확인]. 열리면 패널로 포커스를 옮긴다
export function SchedulePanel({ initialValue, onConfirm }: SchedulePanelProps) {
  const [draft, setDraft] = useState(initialValue);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  function update(part: { date?: Date; hour?: number; minute?: number }) {
    const next = new Date(part.date ?? draft);
    next.setHours(
      part.hour ?? draft.getHours(),
      part.minute ?? draft.getMinutes(),
      0,
      0,
    );
    setDraft(next);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="예약 시각 선택"
      tabIndex={-1}
      className="absolute left-0 z-10 mt-[7px] flex flex-col gap-2.5 rounded-md border border-grey-200 bg-white p-[19px] shadow-[0_3.5px_9px_rgba(0,0,0,0.12)] outline-hidden"
    >
      <Calendar
        initialMonth={draft}
        isSelected={(date) => isSameDay(date, draft)}
        isDisabled={(date) => date < today}
        onSelect={(date) => update({ date })}
      />
      <div className="flex items-center gap-2 text-[13px]/[1.4]">
        <span className="font-bold">시간</span>
        <TimeSelect
          label="시"
          options={HOURS}
          value={draft.getHours()}
          onChange={(hour) => update({ hour })}
        />
        :
        <TimeSelect
          label="분"
          options={MINUTES}
          value={draft.getMinutes()}
          onChange={(minute) => update({ minute })}
        />
      </div>
      <button
        type="button"
        onClick={() => onConfirm(draft)}
        className="self-start rounded-[9px] bg-btn-brand px-[19px] py-[7px] text-[13px]/[1.4] font-bold text-on-fill-default"
      >
        확인
      </button>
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
