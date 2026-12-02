"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

import chevronDown from "@/assets/images/chevron-down.svg";
import { cn } from "@/lib/cn";

type DropdownProps<T extends string> = {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** 스크린리더용 이름 (예: 기간). "기간, 최근 30일"처럼 고른 값과 함께 읽힌다 */
  label: string;
  /** 필드 너비 등 (기본 149px) */
  className?: string;
  /** 고른 값이 options에 없을 때 회색으로 보여준다 (예: 기사 선택) */
  placeholder?: string;
  /** 있으면 테두리를 빨갛게 하고 아래에 보여준다 */
  error?: string;
};

// Figma field + options: 누르면 목록이 열리고 항목을 고르면 닫힌다
// 키보드: 열면 고른 항목으로 포커스가 가고 Tab으로 이동, 고르거나 Esc로 닫으면 필드로 돌아온다
export function Dropdown<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
  placeholder,
  error,
}: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const listId = `${id}-list`;
  const errorId = `${id}-error`;
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!isOpen) return;
    selectedRef.current?.focus();
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      // 포커스가 이 드롭다운 밖이면 목록만 닫고 Esc는 원래 받을 곳(모달 등)으로 보낸다
      if (!rootRef.current?.contains(event.target as Node)) return;
      // 모달 · 드로어 안에서 목록만 닫고 바깥(모달 닫기 등)까지 Esc가 가지 않게 막는다
      event.stopPropagation();
      triggerRef.current?.focus();
    }
    document.addEventListener("pointerdown", handlePointerDown);
    // 캡처 단계로 받아야 document에 먼저 등록된 다른 Esc 처리(Dialog)보다 앞선다
    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [isOpen]);

  // 목록이 사라지면 포커스가 페이지 처음으로 빠지므로 필드로 되돌린다
  function close() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  function handleSelect(next: T) {
    onChange(next);
    close();
  }

  return (
    <div ref={rootRef} className="relative">
      <span id={labelId} className="sr-only">
        {label}
      </span>
      <button
        ref={triggerRef}
        type="button"
        aria-labelledby={`${labelId} ${valueId}`}
        aria-expanded={isOpen}
        aria-controls={isOpen ? listId : undefined}
        aria-describedby={error ? errorId : undefined}
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          "flex h-11 w-[149px] items-center justify-between gap-2 rounded-[12px] border border-grey-200 bg-white px-3.5 text-[14px]/[1.4]",
          error && "border-red-200",
          className,
        )}
      >
        <span
          id={valueId}
          className={cn("truncate", !selected && "text-tertiary")}
        >
          {selected?.label ?? placeholder}
        </span>
        <Image src={chevronDown} alt="" width={12} height={12} />
      </button>
      {isOpen && (
        // 필드는 보통 줄 오른쪽 끝에 있어 목록을 오른쪽에 맞춘다
        <ul
          id={listId}
          aria-labelledby={labelId}
          className="absolute right-0 z-10 mt-[7px] flex w-full min-w-[233px] flex-col gap-0.5 rounded-md border border-grey-200 bg-white p-[7px] shadow-[0_3.5px_9px_rgba(0,0,0,0.12)]"
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li key={option.value}>
                <button
                  ref={isSelected ? selectedRef : undefined}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(option.value)}
                  className={cn(
                    "w-full rounded-[7px] px-3 py-[9px] text-left text-[13px]/[1.4] text-grey-500 hover:bg-grey-100",
                    isSelected &&
                      "bg-green-opacity-100 font-bold text-brand hover:bg-green-opacity-100",
                  )}
                >
                  {option.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-[12px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
