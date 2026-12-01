import Image from "next/image";
import type { ComponentProps } from "react";

import spinner from "@/assets/images/spinner.svg";
import { cn } from "@/lib/cn";

type ButtonProps = ComponentProps<"button"> & {
  /** neutral: 검은 버튼(로그인) · weak: 회색 버튼(다시 시도) */
  variant?: "neutral" | "weak";
  /** 스피너를 보여주고 누름을 막는다 (중복 제출 방지) */
  isLoading?: boolean;
};

// Figma btn 로그인 · btn 다시 시도: neutral · weak · disabled · 로딩
export function Button({
  variant = "neutral",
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
        "flex h-12 items-center justify-center gap-[7px] rounded-md bg-btn-neutral px-5 text-[14px]/[1.4] font-bold text-on-fill-default",
        variant === "weak" && "bg-btn-neutral-weak text-primary",
        "disabled:bg-btn-disabled disabled:text-tertiary",
        // 로딩도 disabled지만 색은 그대로 둔다
        isLoading && "disabled:bg-btn-neutral disabled:text-on-fill-default",
        className,
      )}
      {...props}
    >
      {isLoading && (
        <Image
          src={spinner}
          alt=""
          width={14}
          height={14}
          className="animate-spin"
        />
      )}
      {children}
    </button>
  );
}
