import { Button } from "@/components/button/button";
import { cn } from "@/lib/cn";

type BulkActionBarProps = {
  selectedCount: number;
  /** 선택한 기사 중 숨길 수 있는(노출 중) 기사 수 */
  hideableCount: number;
  /** 선택한 기사 중 복구할 수 있는(숨김) 기사 수 */
  restorableCount: number;
  onHide: () => void;
  onRestore: () => void;
};

// Figma 일괄 작업 바: N개 선택됨 + [숨기기] [복구]. 할 수 있는 기사가 없으면 버튼을 막는다
export function BulkActionBar({
  selectedCount,
  hideableCount,
  restorableCount,
  onHide,
  onRestore,
}: BulkActionBarProps) {
  return (
    <div className="flex items-center gap-3">
      <p
        aria-live="polite"
        className={cn(
          "text-[13px] font-medium text-strong",
          selectedCount === 0 && "font-normal text-tertiary",
        )}
      >
        {selectedCount}개 선택됨
      </p>
      <Button
        size="sm"
        variant="danger-weak"
        disabled={hideableCount === 0}
        onClick={onHide}
        className="rounded-[8px]"
      >
        숨기기
      </Button>
      <Button
        size="sm"
        variant="weak"
        disabled={restorableCount === 0}
        onClick={onRestore}
        className="rounded-[8px]"
      >
        복구
      </Button>
    </div>
  );
}
