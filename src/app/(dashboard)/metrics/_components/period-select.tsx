"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Dropdown } from "@/components/dropdown/dropdown";
import { PERIOD_DAYS, toPeriodDays } from "@/utils/get-metrics-range";

// shortcut: 기획의 [직접 선택](시작일 · 종료일 입력)은 날짜 선택 UI가 없어 뺐다. 날짜 선택 작업 때 추가 (서버 최대 92일)
const PERIOD_OPTIONS = PERIOD_DAYS.map((days) => ({
  value: String(days),
  label: `최근 ${days}일`,
}));

// 기간은 모든 지표 탭이 같이 쓰므로 주소(?period=)에 둔다
export function PeriodSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const period = String(toPeriodDays(searchParams.get("period")));

  function handleChange(next: string) {
    const params = new URLSearchParams(searchParams);
    params.set("period", next);
    router.replace(`${pathname}?${params}`, { scroll: false });
  }

  return (
    <Dropdown
      label="기간"
      options={PERIOD_OPTIONS}
      value={period}
      onChange={handleChange}
    />
  );
}
