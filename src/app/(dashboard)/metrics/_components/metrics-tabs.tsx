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

export function MetricsTabsFallback() {
  return <Tabs label="지표 종류" items={TABS} />;
}
