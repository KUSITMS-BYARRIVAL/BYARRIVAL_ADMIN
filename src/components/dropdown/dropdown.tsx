"use client";

import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/cn";

type DropdownProps<T extends string> = {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** 스크린리더용 이름 (예: 기간) */
  label: string;
};

// Figma field + options: 누르면 목록이 열리고 항목을 고르면 닫힌다
export function Dropdown<T extends string>({
  options,
  value,
  onChange,
  label,
}: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!isOpen) return;
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function handleSelect(next: T) {
    onChange(next);
    setIsOpen(false);
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-11 w-[149px] items-center rounded-[12px] border border-grey-200 bg-white px-3.5 text-[14px]/[1.4]"
      >
        {selected?.label}
      </button>
      {isOpen && (
        // 필드는 보통 줄 오른쪽 끝에 있어 목록을 오른쪽에 맞춘다
        <div
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute right-0 z-10 mt-[7px] flex w-[233px] flex-col gap-0.5 rounded-md border border-grey-200 bg-white p-[7px] shadow-[0_3.5px_9px_rgba(0,0,0,0.12)]"
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(option.value)}
                className={cn(
                  "rounded-[7px] px-3 py-[9px] text-left text-[13px]/[1.4] text-grey-500 hover:bg-grey-100",
                  isSelected &&
                    "bg-green-opacity-100 font-bold text-brand hover:bg-green-opacity-100",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
