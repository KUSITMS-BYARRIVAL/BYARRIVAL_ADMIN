"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";
import { getCalendarWeeks } from "@/utils/get-calendar-weeks";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

type CalendarProps = {
  /** 처음 보여줄 달 (그 달의 아무 날) */
  initialMonth: Date;
  isSelected: (date: Date) => boolean;
  /** 기간 선택에서 시작일 · 종료일 사이 (연한 초록) */
  isInRange?: (date: Date) => boolean;
  /** 고를 수 없는 날 (예: 오늘 이전) */
  isDisabled?: (date: Date) => boolean;
  onSelect: (date: Date) => void;
};

// Figma calendar: 월 이동(‹ ›) · 요일 · 날짜. 고른 날은 초록 알약, 고를 수 없는 날은 흐리게
export function Calendar({
  initialMonth,
  isSelected,
  isInRange = () => false,
  isDisabled = () => false,
  onSelect,
}: CalendarProps) {
  const [month, setMonth] = useState(
    () => new Date(initialMonth.getFullYear(), initialMonth.getMonth(), 1),
  );
  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  return (
    <div className="flex w-[228px] flex-col gap-[7px]">
      <div className="flex items-center justify-between">
        <p aria-live="polite" className="text-[13px]/[1.4] font-bold">
          {year}년 {monthIndex + 1}월
        </p>
        <div className="flex text-[14px] text-secondary">
          <button
            type="button"
            aria-label="이전 달"
            className="size-7"
            onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="다음 달"
            className="size-7"
            onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}
          >
            ›
          </button>
        </div>
      </div>
      <table className="w-full table-fixed text-[12px]/[1.4]">
        <thead>
          <tr>
            {WEEKDAYS.map((day) => (
              <th
                key={day}
                scope="col"
                className="h-7 font-normal text-tertiary"
              >
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {getCalendarWeeks(year, monthIndex).map((week, weekIndex) => (
            <tr key={weekIndex}>
              {week.map((date, dayIndex) => (
                <td key={dayIndex} className="h-7 p-0 text-center">
                  {date && (
                    <DayButton
                      date={date}
                      isSelected={isSelected(date)}
                      isInRange={isInRange(date)}
                      isDisabled={isDisabled(date)}
                      onSelect={onSelect}
                    />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DayButton({
  date,
  isSelected,
  isInRange,
  isDisabled,
  onSelect,
}: {
  date: Date;
  isSelected: boolean;
  isInRange: boolean;
  isDisabled: boolean;
  onSelect: (date: Date) => void;
}) {
  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-pressed={isSelected}
      aria-label={`${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`}
      onClick={() => onSelect(date)}
      className={cn(
        "h-7 w-8 rounded-full text-grey-500 disabled:text-tertiary",
        isInRange && "bg-green-100 text-brand",
        isSelected && "bg-btn-brand font-bold text-on-fill-default",
      )}
    >
      {date.getDate()}
    </button>
  );
}
