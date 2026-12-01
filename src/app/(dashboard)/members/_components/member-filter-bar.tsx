import { Dropdown } from "@/components/dropdown/dropdown";
import { SearchField } from "@/components/search-field/search-field";
import type { MemberStatus, TravelType } from "@/types/member/member.types";

import { STATUS_LABEL, TRAVEL_TYPE_LABEL } from "../_constants";

export const ALL = "all";

const TRAVEL_TYPES: TravelType[] = ["WORKER", "STUDENT", "ETC"];
const STATUSES: MemberStatus[] = ["NORMAL", "RESTRICTED"];

type MemberFilterBarProps = {
  query: string;
  travelType: TravelType | typeof ALL;
  status: MemberStatus | typeof ALL;
  total: number;
  onQueryChange: (query: string) => void;
  onTravelTypeChange: (travelType: TravelType | typeof ALL) => void;
  onStatusChange: (status: MemberStatus | typeof ALL) => void;
};

// 검색 · 유형 · 상태 필터와 총 회원 수
export function MemberFilterBar({
  query,
  travelType,
  status,
  total,
  onQueryChange,
  onTravelTypeChange,
  onStatusChange,
}: MemberFilterBarProps) {
  return (
    <>
      <div className="flex items-center gap-2.5">
        <SearchField
          label="닉네임 · 회원번호 검색"
          placeholder="닉네임 · 회원번호 검색"
          className="w-[260px]"
          maxLength={30}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
        <Dropdown
          label="유형"
          className="w-[120px]"
          options={[
            { value: ALL, label: "유형 전체" },
            ...TRAVEL_TYPES.map((value) => ({
              value,
              label: TRAVEL_TYPE_LABEL[value],
            })),
          ]}
          value={travelType}
          onChange={onTravelTypeChange}
        />
        <Dropdown
          label="상태"
          className="w-[120px]"
          options={[
            { value: ALL, label: "상태 전체" },
            ...STATUSES.map((value) => ({ value, label: STATUS_LABEL[value] })),
          ]}
          value={status}
          onChange={onStatusChange}
        />
      </div>
      <p className="text-[12px]/[1.4] text-tertiary">
        총 {total.toLocaleString()}명 · 이메일 등 개인정보는 마스킹돼요
      </p>
    </>
  );
}
