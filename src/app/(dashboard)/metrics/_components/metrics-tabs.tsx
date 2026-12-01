"use client";

import { usePathname, useSearchParams } from "next/navigation";

import { Tabs } from "@/components/tabs/tabs";

const TABS = [
  { label: "개요", href: "/metrics" },
  { label: "퍼널", href: "/metrics/funnel" },
  { label: "리텐션", href: "/metrics/retention" },
  { label: "알림·콘텐츠", href: "/metrics/content" },
];

// 탭을 옮겨도 고른 기간(?period)이 유지되도록 링크에 붙인다
export function MetricsTabs() {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const items = TABS.map((tab) => ({
    label: tab.label,
    href: query ? `${tab.href}?${query}` : tab.href,
  }));
  const active = items[TABS.findIndex((tab) => tab.href === pathname)];

  return <Tabs label="지표 종류" items={items} activeHref={active?.href} />;
}

// 주소의 기간을 읽기 전 잠깐 보이는 자리 표시. 이때 링크로 이동하면 ?period가 빠지므로 누를 수 없는 글자로만 둔다
export function MetricsTabsFallback() {
  return (
    <div aria-hidden className="flex">
      {TABS.map((tab) => (
        <span
          key={tab.href}
          className="border-b border-transparent px-4 pt-[5px] pb-2 text-[14px]/[1.4] font-medium text-grey-500"
        >
          {tab.label}
        </span>
      ))}
    </div>
  );
}
