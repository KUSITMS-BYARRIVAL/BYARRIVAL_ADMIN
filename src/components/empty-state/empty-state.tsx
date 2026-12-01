import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type EmptyStateProps = {
  title: string;
  description?: string;
  /** 안내 아래 버튼 (예: [필터 초기화]) */
  action?: ReactNode;
  className?: string;
};

// Figma 데이터 없음 · 검색 결과 없음: 가운데 회색 안내 문구 (+ 버튼)
export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 py-6 text-center text-tertiary",
        className,
      )}
    >
      <p className="text-[13px]">{title}</p>
      {description && <p className="text-[11px]">{description}</p>}
      {action}
    </div>
  );
}
