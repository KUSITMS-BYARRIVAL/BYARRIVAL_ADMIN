"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * 팝오버 닫기: 바깥을 누르거나, 포커스가 안에 있을 때 Esc를 누르면 onDismiss
 * Esc는 캡처 단계에서 막아 바깥(모달 등)이 같이 닫히지 않게 한다. 포커스가 밖이면 Esc를 건드리지 않는다
 */
export function useDismiss(
  ref: RefObject<HTMLElement | null>,
  onDismiss: () => void,
  isActive = true,
) {
  const onDismissRef = useRef(onDismiss);
  useEffect(() => {
    onDismissRef.current = onDismiss;
  });

  useEffect(() => {
    if (!isActive) return;
    function handlePointerDown(event: PointerEvent) {
      if (!ref.current?.contains(event.target as Node)) onDismissRef.current();
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (!ref.current?.contains(event.target as Node)) return;
      event.stopPropagation();
      onDismissRef.current();
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [ref, isActive]);
}
