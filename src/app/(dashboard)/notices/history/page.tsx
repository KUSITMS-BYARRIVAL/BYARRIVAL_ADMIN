import { Suspense } from "react";

import { SendHistoryView } from "../_components/send-history-view";

// ADM-S06-2 발송 이력
export default function SendHistoryPage() {
  return (
    // 오늘 기준 기간으로 거르므로 미리 그리지 않고 요청 때 그린다
    <Suspense>
      <SendHistoryView />
    </Suspense>
  );
}
