import { Badge } from "@/components/badge/badge";
import { cn } from "@/lib/cn";
import type { EditorPickItem } from "@/types/editor-pick/editor-pick.types";

import { STATUS_LABEL, STATUS_TONE } from "../_constants";

type SmalltalkTableProps = {
  picks: EditorPickItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

const HEAD = "px-1.5 text-left text-[12px] font-bold text-tertiary";

// Figma 스몰토크 목록: 행을 누르면 오른쪽 편집 폼에 불러온다
export function SmalltalkTable({
  picks,
  selectedId,
  onSelect,
}: SmalltalkTableProps) {
  return (
    <table className="w-full table-fixed">
      <colgroup>
        <col className="w-[70px]" />
        <col className="w-[142px]" />
        <col />
        <col className="w-[116px]" />
      </colgroup>
      <thead className="bg-default">
        <tr className="h-11">
          <th className={cn(HEAD, "pl-5")}>순서</th>
          <th className={HEAD}>상황</th>
          <th className={HEAD}>연결 기사</th>
          <th className={cn(HEAD, "pr-5")}>상태</th>
        </tr>
      </thead>
      <tbody>
        {picks.map((pick) => {
          const id = String(pick.editorPickId);
          const isSelected = id === selectedId;
          return (
            <tr
              key={id}
              onClick={() => onSelect(id)}
              className={cn(
                "h-[60px] cursor-pointer border-t border-grey-200 hover:bg-grey-50",
                isSelected && "bg-green-50 hover:bg-green-50",
              )}
            >
              <td
                className={cn(
                  "pr-1.5 pl-5 text-[14px] font-bold text-tertiary",
                  isSelected && "text-brand",
                )}
              >
                {pick.order}
              </td>
              <td className="px-1.5">
                {/* 키보드로도 고를 수 있게 상황을 버튼으로 둔다 */}
                <button
                  type="button"
                  aria-current={isSelected}
                  className="block max-w-full truncate text-left text-[14px]/[1.4] font-medium text-strong"
                >
                  <span className="sr-only">
                    {pick.order}번 {pick.article.title}
                  </span>
                  {/* shortcut: 상황 필드가 API에 없다. 백엔드에 요청함, 추가되면 표시 */}
                  –
                </button>
              </td>
              <td className="truncate px-1.5 text-[13px]/[1.4] text-secondary">
                {pick.article.title}
              </td>
              <td className="pr-5 pl-1.5">
                <Badge tone={STATUS_TONE[pick.status]}>
                  {STATUS_LABEL[pick.status]}
                </Badge>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
