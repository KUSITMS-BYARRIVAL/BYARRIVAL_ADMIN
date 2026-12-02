import Link from "next/link";

import { cn } from "@/lib/cn";

type TabsProps = {
  /** isDisabled: 아직 화면이 없는 탭 (보이기만 하고 누를 수 없다) */
  items: { label: string; href: string; isDisabled?: boolean }[];
  /** 현재 탭의 href (사용처에서 경로로 판단해 넘긴다) */
  activeHref?: string;
  label: string;
};

// Figma 밑줄 탭: 탭마다 페이지가 있어 링크로 이동한다
export function Tabs({ items, activeHref, label }: TabsProps) {
  return (
    <nav aria-label={label} className="flex">
      {items.map(({ label: itemLabel, href, isDisabled }) => {
        const isActive = href === activeHref;
        if (isDisabled)
          return (
            <span
              key={href}
              aria-disabled
              className="border-b border-transparent px-4 pt-[5px] pb-2 text-[14px]/[1.4] font-medium text-tertiary"
            >
              {itemLabel}
            </span>
          );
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
