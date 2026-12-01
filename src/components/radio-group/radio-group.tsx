"use client";

import { useRef, type KeyboardEvent } from "react";

import { cn } from "@/lib/cn";

type RadioGroupProps<T extends string> = {
  options: { value: T; label: string }[];
  /** 아직 고르지 않았으면 null */
  value: T | null;
  onChange: (value: T) => void;
  /** 스크린리더용 그룹 이름 (예: 숨김 사유) */
  label: string;
};

const STEP: Record<string, number> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
};

// Figma radio: 줄 전체를 누르는 선택지. 라디오 키보드 규칙(방향키로 옮기며 고름, Tab은 한 곳에만 멈춤)
export function RadioGroup<T extends string>({
  options,
  value,
  onChange,
  label,
}: RadioGroupProps<T>) {
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedIndex = options.findIndex((option) => option.value === value);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = STEP[event.key];
    if (!step) return;
    event.preventDefault();
    const from = selectedIndex === -1 ? (step > 0 ? -1 : 0) : selectedIndex;
    const next = (from + step + options.length) % options.length;
    onChange(options[next].value);
    itemRefs.current[next]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className="flex flex-col gap-2"
    >
      {options.map((option, index) => {
        const isSelected = index === selectedIndex;
        // 아무것도 안 골랐으면 첫 항목에서 Tab이 멈춘다
        const isTabStop = isSelected || (selectedIndex === -1 && index === 0);
        return (
          <button
            key={option.value}
            ref={(element) => {
              itemRefs.current[index] = element;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={isTabStop ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={cn(
              "flex h-[46px] items-center gap-3 rounded-[12px] border border-grey-200 bg-white px-4 text-left text-[14px]/[1.4] font-medium text-secondary",
              isSelected && "border-green-500 bg-green-50 font-bold text-brand",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "size-5 shrink-0 rounded-full border-[1.5px] border-grey-300 bg-white",
                isSelected && "border-[5px] border-white bg-green-500",
              )}
            />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
