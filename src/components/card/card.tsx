import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type CardProps = {
  title?: string;
  /** 제목 아래 회색 설명 (예: 마지막에 고른 값 기준) */
  description?: string;
  /** 제목 줄 오른쪽 (ⓘ 안내 등) */
  action?: ReactNode;
  className?: string;
  children: ReactNode;
};

// Figma ADM 카드: 흰 바탕 + 테두리 + 제목 · 설명
export function Card({
  title,
  description,
  action,
  className,
  children,
}: CardProps) {
  return (
    <section
      className={cn(
        "flex flex-col gap-3 rounded-md border border-grey-200 bg-white px-[19px] py-[17px]",
        className,
      )}
    >
      {title && (
        <header className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1">
            <h2 className="text-[14px] font-bold">{title}</h2>
            {action}
          </div>
          {description && (
            <p className="text-[10px] text-tertiary">{description}</p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
