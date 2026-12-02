import { ErrorState } from "@/components/error-state/error-state";
import { Skeleton } from "@/components/skeleton/skeleton";

export function MetricsSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className="h-[120px] w-full" />
      <Skeleton className="h-[300px] w-full" />
    </div>
  );
}

type MetricsStateProps = {
  isPending: boolean;
  onRetry: () => void;
};

// 지표 탭 본문의 처음 불러오는 중 · 실패 (PostHog 조회 실패 503 포함)
export function MetricsState({ isPending, onRetry }: MetricsStateProps) {
  if (isPending) return <MetricsSkeleton />;
  return (
    <ErrorState
      onRetry={onRetry}
      className="rounded-md border border-grey-200 bg-white py-10"
    />
  );
}
