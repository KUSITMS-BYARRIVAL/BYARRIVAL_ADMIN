"use client";

import { useRef, type KeyboardEvent } from "react";

import { cn } from "@/lib/cn";

type ChipGroupProps<T extends string> = {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** 스크린리더용 그룹 이름 (예: 컨디션) */
  label: string;
  /** sm: 글자 높이 · md: 36px (기사 상태 탭) */
  size?: "sm" | "md";
};

const STEP: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

// Figma chip: 하나만 고르는 칩 묶음
// 라디오 키보드 규칙: Tab은 고른 칩 하나에만 멈추고, 방향키로 옮기면 바로 고른다 (끝에서 반대편으로 돈다)
export function ChipGroup<T extends string>({
  options,
  value,
  onChange,
  label,
  size = "sm",
}: ChipGroupProps<T>) {
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = STEP[event.key];
    if (!step) return;
    event.preventDefault();
    const current = options.findIndex((option) => option.value === value);
    const next = (current + step + options.length) % options.length;
    onChange(options[next].value);
    chipRefs.current[next]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className="flex gap-[9px]"
    >
      {options.map((option, index) => {
        const isSelected = option.value === value;
        return (
          <button
            key={option.value}
            ref={(element) => {
              chipRefs.current[index] = element;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-full border border-grey-200 bg-white px-4 text-[14px]/[1.4] font-medium text-tertiary",
              size === "md" && "h-9",
              isSelected &&
                "border-transparent bg-green-opacity-100 font-bold text-brand",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
