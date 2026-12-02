import { Badge } from "@/components/badge/badge";
import { cn } from "@/lib/cn";
import type { Member } from "@/types/member/member.types";

import {
  PROVIDER_LABEL,
  STATUS_LABEL,
  STATUS_TONE,
  TRAVEL_TYPE_LABEL,
} from "../_constants";

type MemberTableProps = {
  members: Member[];
  selectedId: number | null;
  onSelect: (memberId: number) => void;
};

const HEAD = "px-1.5 text-left text-[12px] font-bold text-tertiary";
const CELL = "truncate px-1.5 text-[13px]/[1.4] text-secondary";

// 행을 누르면 오른쪽 상세 드로어가 열린다
export function MemberTable({
  members,
  selectedId,
  onSelect,
}: MemberTableProps) {
  return (
    <table className="w-full table-fixed">
      <colgroup>
        <col className="w-[96px]" />
        <col className="w-[112px]" />
        <col className="w-[88px]" />
        <col className="w-[72px]" />
        <col />
        <col className="w-[112px]" />
        <col className="w-[96px]" />
      </colgroup>
      <thead className="bg-default">
        <tr className="h-11">
          <th scope="col" className={cn(HEAD, "pl-5")}>
            회원번호
          </th>
          <th scope="col" className={HEAD}>
            닉네임
          </th>
          <th scope="col" className={HEAD}>
            가입 수단
          </th>
          <th scope="col" className={HEAD}>
            유형
          </th>
          <th scope="col" className={HEAD}>
            직군
          </th>
          <th scope="col" className={HEAD}>
            근무 지역
          </th>
          <th scope="col" className={cn(HEAD, "pr-5")}>
            상태
          </th>
        </tr>
      </thead>
      <tbody>
        {members.map((member) => {
          const isSelected = member.memberId === selectedId;
          return (
            <tr
              key={member.memberId}
              onClick={() => onSelect(member.memberId)}
              className={cn(
                "h-[60px] cursor-pointer border-t border-grey-200 hover:bg-grey-50",
                isSelected && "bg-green-50 hover:bg-green-50",
              )}
            >
              <td className={cn(CELL, "pl-5 text-tertiary")}>
                #{member.memberId}
              </td>
              <td className="px-1.5">
                {/* 키보드로도 고를 수 있게 닉네임을 버튼으로 둔다 */}
                <button
                  type="button"
                  aria-current={isSelected}
                  className="block max-w-full truncate text-left text-[14px]/[1.4] font-bold text-strong"
                >
                  {member.nickname}
                </button>
              </td>
              <td className={CELL}>{PROVIDER_LABEL[member.provider]}</td>
              <td className={CELL}>{TRAVEL_TYPE_LABEL[member.travelType]}</td>
              <td className={CELL}>{member.jobGroup?.name ?? "–"}</td>
              <td className={CELL}>
                {member.region
                  ? `${member.region.sidoName} ${member.region.sigunguName}`
                  : "–"}
              </td>
              <td className="pr-5 pl-1.5">
                <Badge tone={STATUS_TONE[member.status]}>
                  {STATUS_LABEL[member.status]}
                </Badge>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
