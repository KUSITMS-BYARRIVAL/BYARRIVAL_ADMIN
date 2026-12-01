import { Suspense, type ReactNode } from "react";

import { PeriodSelect } from "./period-select";

// 탭 본문 맨 위 줄: 왼쪽은 탭마다 다른 내용(갱신 시각 · 칩), 오른쪽은 공통 기간 선택
export function MetricsToolbar({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>{children}</div>
      {/* 주소의 기간(searchParams)은 요청 때 정해져 미리 그릴 수 없으므로 Suspense가 필요하다 */}
      <Suspense fallback={<div className="h-11 w-[149px]" />}>
        <PeriodSelect />
      </Suspense>
    </div>
  );
}
