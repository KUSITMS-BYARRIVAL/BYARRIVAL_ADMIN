import { cn } from "@/lib/cn";

// Figma 로딩 스켈레톤 막대. 크기는 className으로 정한다
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("animate-pulse rounded-[5px] bg-grey-100", className)}
    />
  );
}
