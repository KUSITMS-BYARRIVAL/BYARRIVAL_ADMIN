import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

type SearchFieldProps = Omit<ComponentProps<"input">, "type"> & {
  /** 스크린리더용 이름 (예: 기사 제목 검색) */
  label: string;
};

// Figma field (검색): 기사 제목 검색 등
export function SearchField({ label, className, ...props }: SearchFieldProps) {
  return (
    <input
      {...props}
      type="search"
      aria-label={label}
      className={cn(
        "h-11 w-[360px] rounded-[12px] border border-grey-200 bg-white px-3.5 text-[14px]/[1.4] outline-hidden placeholder:text-tertiary focus:border-grey-800",
        className,
      )}
    />
  );
}
