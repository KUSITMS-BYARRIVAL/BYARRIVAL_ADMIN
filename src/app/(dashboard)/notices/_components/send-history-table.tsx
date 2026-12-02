import { Badge } from "@/components/badge/badge";
import type { SendHistoryRow } from "@/types/notice/notice.types";

import { KIND_LABEL, STATUS_LABEL, STATUS_TONE } from "../_constants";

const HEAD = "text-left text-[12px] font-bold text-secondary";
const CELL = "truncate text-[13px]/[1.4] text-primary";

// 수동 발송과 자동 알림을 한 표에. 예약처럼 결과가 없으면 "–"
export function SendHistoryTable({ items }: { items: SendHistoryRow[] }) {
  return (
    <table className="w-full table-fixed">
      <colgroup>
        <col className="w-[154px]" />
        <col className="w-[177px]" />
        <col />
        <col className="w-[200px]" />
        <col className="w-[154px]" />
      </colgroup>
      <thead className="bg-grey-100">
        <tr className="h-[37px]">
          <th scope="col" className={`${HEAD} pl-[19px]`}>
            발송 일시
          </th>
          <th scope="col" className={HEAD}>
            유형
          </th>
          <th scope="col" className={HEAD}>
            제목
          </th>
          <th scope="col" className={HEAD}>
            결과
          </th>
          <th scope="col" className={`${HEAD} pr-[19px]`}>
            상태
          </th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id} className="h-12 border-t border-default">
            <td className={`${CELL} pl-[19px]`}>{item.time}</td>
            <td className={CELL}>{KIND_LABEL[item.kind]}</td>
            <td className={CELL}>{item.title}</td>
            <td className={CELL}>{item.result}</td>
            <td className="pr-[19px]">
              <Badge size="sm" tone={STATUS_TONE[item.status]}>
                {STATUS_LABEL[item.status]}
              </Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
