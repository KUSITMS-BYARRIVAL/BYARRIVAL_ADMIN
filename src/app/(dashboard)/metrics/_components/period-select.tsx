"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Dropdown } from "@/components/dropdown/dropdown";

// shortcut: 기획의 [직접 선택](시작일 · 종료일 입력)은 날짜 선택 UI가 없어 뺐다. 날짜 선택 작업 때 추가
const PERIOD_OPTIONS = [
  { value: "7", label: "최근 7일" },
  { value: "30", label: "최근 30일" },
  { value: "90", label: "최근 90일" },
] as const;

type Period = (typeof PERIOD_OPTIONS)[number]["value"];

const DEFAULT_PERIOD: Period = "30";

function toPeriod(value: string | null): Period {
  return PERIOD_OPTIONS.some((option) => option.value === value)
    ? (value as Period)
    : DEFAULT_PERIOD;
}

// 기간은 모든 지표 탭이 같이 쓰므로 주소(?period=)에 둔다
export function PeriodSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const period = toPeriod(searchParams.get("period"));

  function handleChange(next: Period) {
    const params = new URLSearchParams(searchParams);
    params.set("period", next);
    router.replace(`${pathname}?${params}`, { scroll: false });
  }

  return (
    <Dropdown
      label="기간"
      options={[...PERIOD_OPTIONS]}
      value={period}
      onChange={handleChange}
    />
  );
}
