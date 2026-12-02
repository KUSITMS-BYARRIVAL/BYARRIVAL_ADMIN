"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import chevronDown from "@/assets/images/chevron-down.svg";
import { useDismiss } from "@/hooks/use-dismiss";
import { cn } from "@/lib/cn";
import { formatNoticeTime } from "@/utils/format-notice-time";

import { SchedulePanel } from "./schedule-panel";

type ScheduleFieldProps = {
  value: Date;
  onChange: (value: Date) => void;
  /** 있으면 테두리를 빨갛게 하고 아래에 보여준다 */
  error?: string;
};

// Figma 발송 시점(예약): 필드를 누르면 달력 · 시간이 열리고 [확인]으로 반영. 닫히면 필드로 포커스를 돌려준다
// shortcut: 기기 시간을 KST로 본다. 한국 밖에서 쓰면 서버 시각(KST)과 어긋날 수 있다
export function ScheduleField({ value, onChange, error }: ScheduleFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const label = `${formatNoticeTime(value, "schedule")} KST`;

  function close() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  useDismiss(rootRef, close, isOpen);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={`예약 시각 ${label}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          "flex h-11 w-[240px] items-center justify-between rounded-[12px] border border-grey-200 bg-white px-3.5 text-[14px]/[1.4]",
          error && "border-red-200",
        )}
      >
        {label}
        <Image src={chevronDown} alt="" width={12} height={12} />
      </button>
      {isOpen && (
        <SchedulePanel
          initialValue={value}
          onConfirm={(next) => {
            onChange(next);
            close();
          }}
        />
      )}
      {error && (
        <p role="alert" className="mt-2 text-[12px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
