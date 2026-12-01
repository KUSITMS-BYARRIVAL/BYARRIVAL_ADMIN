"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type TooltipProps = {
  content: ReactNode;
  /** 말풍선을 띄울 대상 (ⓘ 버튼, 표 칸 등) */
  children: ReactNode;
};

// Figma 검은 말풍선: 마우스를 올리거나 누르면 열리고, 벗어나거나 다른 곳을 누르면 닫힌다
// 클릭으로도 여는 이유: Safari는 버튼을 눌러도 포커스를 주지 않아 focus만으로는 열리지 않는다
export function Tooltip({ content, children }: TooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const tooltipId = useId();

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

  return (
    <span
      ref={rootRef}
      aria-describedby={isOpen ? tooltipId : undefined}
      className="relative inline-flex"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
      onClick={() => setIsOpen(true)}
    >
      {children}
      {isOpen && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute top-full left-1/2 z-10 mt-2 flex w-max max-w-[395px] -translate-x-1/2 flex-col gap-[5px] rounded-md bg-grey-800 px-[19px] py-[17px] text-left text-[12px] text-white shadow-[0_3.5px_9px_rgba(0,0,0,0.12)]"
        >
          {content}
        </span>
      )}
    </span>
  );
}
