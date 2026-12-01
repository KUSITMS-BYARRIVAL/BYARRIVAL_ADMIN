"use client";

import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

type TooltipProps = {
  content: ReactNode;
  /** 말풍선을 띄울 대상 (ⓘ 버튼, 표 칸 등). 포커스를 받을 수 있는 요소 하나 */
  children: ReactElement<{ "aria-describedby"?: string }>;
};

// Figma 검은 말풍선: 마우스를 올리거나 누르면 열리고, 벗어나거나 다른 곳을 누르면 닫힌다
// 클릭으로도 여는 이유: Safari는 버튼을 눌러도 포커스를 주지 않아 focus만으로는 열리지 않는다
// 마우스 올림 · 포커스 · 클릭을 따로 기억해 셋 다 풀렸을 때만 닫는다 (포커스한 채 마우스만 떠나도 열려 있게)
export function Tooltip({ content, children }: TooltipProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const isOpen = isHovered || isFocused || isPinned;
  const rootRef = useRef<HTMLSpanElement>(null);
  const tooltipId = useId();

  useEffect(() => {
    if (!isOpen) return;
    function close() {
      setIsHovered(false);
      setIsFocused(false);
      setIsPinned(false);
    }
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) close();
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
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
      className="relative inline-flex"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onClick={() => setIsPinned(true)}
    >
      {/* 포커스를 받는 대상에 연결해야 스크린리더가 말풍선 내용을 함께 읽는다 */}
      {cloneElement(children, {
        "aria-describedby": isOpen ? tooltipId : undefined,
      })}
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
