import { Suspense } from "react";

import { NoticeForm } from "./_components/notice-form";

// ADM-S06 새 발송
export default function NoticesPage() {
  return (
    // 지금 시각으로 기본 예약 시각 · 과거 여부를 정하므로 미리 그리지 않고 요청 때 그린다
    <Suspense>
      <NoticeForm />
    </Suspense>
  );
}
