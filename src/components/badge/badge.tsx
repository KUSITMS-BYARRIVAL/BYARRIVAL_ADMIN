import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Tone =
  "neutral" | "muted" | "subtle" | "outline" | "brand" | "danger" | "solid";

type BadgeProps = {
  /** neutral 회색(카테고리 · HARD) · muted 진회색(숨김) · subtle 회색+흐린 글자(읽기 전용) · outline 흰 바탕+테두리(발송 완료 · 예약) · brand 초록(노출 중 · EASY) · danger 빨강(오류) · solid 초록 채움(정답) */
  tone?: Tone;
  /** md 26px(상태 · 카테고리) · sm 22px(난이도 · 안내) */
  size?: "md" | "sm";
  className?: string;
  children: ReactNode;
};

const TONE: Record<Tone, string> = {
  neutral: "bg-grey-100 text-grey-600",
  muted: "bg-grey-200 text-grey-600",
  subtle: "bg-grey-100 font-medium text-tertiary",
  outline: "border border-grey-200 bg-white font-medium text-tertiary",
  brand: "bg-green-100 text-green-700",
  danger: "bg-card-wrong text-danger",
  solid: "bg-green-500 text-on-fill-default",
};

const SIZE = {
  md: "h-[26px] px-2.5 text-[12px]",
  sm: "h-[22px] px-2 text-[11px]",
};

// Figma pill: 상태 · 카테고리 · 난이도 등 짧은 라벨
export function Badge({
  tone = "neutral",
  size = "md",
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full font-bold whitespace-nowrap",
        SIZE[size],
        TONE[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
