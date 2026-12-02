"use client";

import { usePathname } from "next/navigation";

import { Tabs } from "@/components/tabs/tabs";

const TABS = [
  { label: "새 발송", href: "/notices" },
  { label: "발송 이력", href: "/notices/history" },
  // shortcut: 자동 알림 화면은 아직 디자인 전이라 누를 수 없게 둔다. 화면이 생기면 isDisabled를 뺀다
  { label: "자동 알림", href: "/notices/auto", isDisabled: true },
];

export function NoticeTabs() {
  const pathname = usePathname();
  return <Tabs label="알림·공지" items={TABS} activeHref={pathname} />;
}

// 주소를 읽기 전 잠깐 보이는 자리 표시 (cacheComponents에서 usePathname은 기다린다)
export function NoticeTabsFallback() {
  return <Tabs label="알림·공지" items={TABS} />;
}
