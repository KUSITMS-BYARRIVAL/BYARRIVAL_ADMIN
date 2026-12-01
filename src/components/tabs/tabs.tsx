import Link from "next/link";

import { cn } from "@/lib/cn";

type TabsProps = {
  items: { label: string; href: string }[];
  /** 현재 탭의 href (사용처에서 경로로 판단해 넘긴다) */
  activeHref?: string;
  label: string;
};

// Figma 밑줄 탭: 탭마다 페이지가 있어 링크로 이동한다
export function Tabs({ items, activeHref, label }: TabsProps) {
  return (
    <nav aria-label={label} className="flex">
      {items.map(({ label: itemLabel, href }) => {
        const isActive = href === activeHref;
        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "border-b border-transparent px-4 pt-[5px] pb-2 text-[14px]/[1.4] font-medium text-grey-500",
              isActive && "border-green-500 font-bold text-primary",
            )}
          >
            {itemLabel}
          </Link>
        );
      })}
    </nav>
  );
}
