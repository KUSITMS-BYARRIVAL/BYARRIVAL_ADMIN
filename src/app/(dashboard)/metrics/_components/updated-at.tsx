import { formatDateTime } from "@/utils/format-date-time";

import { DATA_SOURCE } from "../_constants";

// 서버가 같은 조건을 1시간 동안 같은 값으로 주므로 언제 값인지 보여준다
export function UpdatedAt({ iso }: { iso: string }) {
  return (
    <p className="text-[11px] text-tertiary">
      {formatDateTime(iso)} 갱신 · {DATA_SOURCE}
    </p>
  );
}
