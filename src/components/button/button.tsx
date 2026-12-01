import Image from "next/image";
import type { ComponentProps } from "react";

import spinner from "@/assets/images/spinner.svg";
import { cn } from "@/lib/cn";

type Variant = "neutral" | "weak" | "danger" | "danger-weak";

type ButtonProps = ComponentProps<"button"> & {
  /** neutral 검정 · weak 회색 · danger 빨강 · danger-weak 연빨강 */
  variant?: Variant;
  /** md: 일반(48px) · sm: 표 · 툴바 안 작은 알약(32px) */
  size?: "md" | "sm";
  /** 스피너를 보여주고 누름을 막는다 (중복 제출 방지) */
  isLoading?: boolean;
};

const VARIANT: Record<Variant, string> = {
  neutral: "bg-btn-neutral text-on-fill-default",
  weak: "bg-btn-neutral-weak text-secondary",
  danger: "bg-btn-danger text-on-fill-default",
  "danger-weak": "bg-card-wrong text-danger",
};

// 로딩도 disabled지만 회색으로 바꾸지 않는다. 흰 스피너가 보이도록 연한 버튼은 검정으로 (Figma 재생성 중)
const LOADING: Record<Variant, string> = {
  neutral: "disabled:bg-btn-neutral disabled:text-on-fill-default",
  weak: "disabled:bg-btn-neutral disabled:text-on-fill-default",
  danger: "disabled:bg-btn-danger disabled:text-on-fill-default",
  "danger-weak": "disabled:bg-btn-neutral disabled:text-on-fill-default",
};

const SIZE = {
  md: "h-12 gap-[7px] rounded-md px-5 text-[14px]/[1.4]",
  sm: "h-8 gap-1.5 rounded-full px-3.5 text-[12px]/[1.4]",
};

// Figma Button: neutral · weak · danger · danger-weak × md · sm, disabled · 로딩
export function Button({
  variant = "neutral",
  size = "md",
  isLoading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={cn(
        "flex shrink-0 items-center justify-center font-bold",
        SIZE[size],
        VARIANT[variant],
        "disabled:bg-btn-disabled disabled:text-tertiary",
        isLoading && LOADING[variant],
        className,
      )}
      {...props}
    >
      {isLoading && (
        <Image
          src={spinner}
          alt=""
          width={size === "sm" ? 12 : 14}
          height={size === "sm" ? 12 : 14}
          className="animate-spin"
        />
      )}
      {children}
    </button>
  );
}
