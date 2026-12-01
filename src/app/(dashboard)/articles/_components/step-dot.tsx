import { cn } from "@/lib/cn";
import type { StepState } from "@/types/article/article.types";

// Figma dot: 정상 초록 · 실패 빨강 채움, 대기는 회색 테두리만
export function StepDot({
  state,
  className,
}: {
  state: StepState;
  /** 크기 (기본 8px) */
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "size-2 shrink-0 rounded-full",
        state === "done" && "bg-green-500",
        state === "failed" && "bg-red-500",
        // 흰 바탕: 처리 이력의 세로선 위에서도 빈 원으로 보이게
        state === "pending" && "border-[1.5px] border-grey-300 bg-white",
        className,
      )}
    />
  );
}
