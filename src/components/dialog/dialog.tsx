"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

type DialogProps = {
  open: boolean;
  /** 바깥(어두운 배경) 클릭 · Esc로 닫을 때 */
  onClose: () => void;
  title: string;
  children: ReactNode;
};

// Figma modal: 어두운 배경 위 가운데 흰 창. 열리면 창으로 포커스, 닫히면 연 버튼으로 포커스를 되돌린다
export function Dialog({ open, onClose, title, children }: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  // 인라인 함수로 넘겨도 열릴 때 한 번만 포커스를 옮기도록 최신 onClose는 ref로 읽는다
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onCloseRef.current();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      opener?.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[rgba(26,26,26,0.55)]"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="flex w-[480px] flex-col gap-5 rounded bg-white p-7 outline-hidden"
      >
        <h2 id={titleId} className="text-[20px]/[1.4] font-bold text-strong">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}
