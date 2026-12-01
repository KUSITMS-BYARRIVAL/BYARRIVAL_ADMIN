import { Button } from "@/components/button/button";
import { cn } from "@/lib/cn";

type ErrorStateProps = {
  onRetry: () => void;
  className?: string;
};

// Figma 불러오기 실패: 안내 문구 + [다시 시도]
export function ErrorState({ onRetry, className }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn("flex flex-col items-center gap-3 py-6", className)}
    >
      <p className="text-[13px] text-tertiary">불러오지 못했어요</p>
      <Button
        type="button"
        variant="weak"
        className="text-primary"
        onClick={onRetry}
      >
        다시 시도
      </Button>
    </div>
  );
}
