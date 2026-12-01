"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import stationActive from "@/assets/images/station-active.svg";
import stationInactive from "@/assets/images/station-inactive.svg";
import { cn } from "@/lib/cn";
import { isPathUnder } from "@/utils/is-path-under";

const MENUS = [
  { label: "기사 관리", href: "/articles" },
  { label: "에디터 픽", href: "/editor-picks" },
  { label: "알림·공지", href: "/notices" },
  { label: "회원 관리", href: "/members" },
  { label: "지표", href: "/metrics" },
];

// 노선(세로선) 위에 역처럼 메뉴를 놓는다. 선은 첫 메뉴 중심(22px)부터 마지막 메뉴 중심까지
export function SidebarMenu({ activeHref }: { activeHref?: string }) {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute top-[22px] bottom-[22px] left-[17px] w-0.5 bg-green-200"
      />
      <ul className="relative flex flex-col gap-2">
        {MENUS.map(({ label, href }) => {
          const isActive = href === activeHref;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex h-11 items-center rounded-[12px] pr-3 pl-[52px] text-[15px]/[1.4] font-medium text-secondary",
                  isActive && "bg-green-100 font-bold text-brand",
                )}
              >
                <Image
                  src={isActive ? stationActive : stationInactive}
                  alt=""
                  width={12}
                  height={12}
                  className="absolute left-3"
                />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ActiveSidebarMenu() {
  const pathname = usePathname();
  const active = MENUS.find(({ href }) => isPathUnder(pathname, href));
  return <SidebarMenu activeHref={active?.href} />;
}
