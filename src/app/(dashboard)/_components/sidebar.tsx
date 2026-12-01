import Image from "next/image";
import { Suspense } from "react";

import logo from "@/assets/images/logo.svg";

import { SidebarAccount } from "./sidebar-account";
import { ActiveSidebarMenu, SidebarMenu } from "./sidebar-menu";

// Figma ADM sidebar: 로고 · 메뉴 · 계정
export function Sidebar() {
  return (
    // 본문이 길어도 메뉴와 하단 계정이 화면에 남도록 고정
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col self-start border-r border-grey-200 bg-white px-4 pt-[30px] pb-[31px]">
      <div className="flex items-center gap-3 px-2">
        <Image src={logo} alt="도착까지" width={104} height={29} />
        <span className="flex h-5 items-center rounded-full bg-green-100 px-2 text-[10px]/[1.4] font-bold text-brand">
          ADMIN
        </span>
      </div>

      <nav aria-label="메뉴" className="mt-[53px]">
        {/* cacheComponents에서 usePathname은 동적 경로(/articles/[id] 등)에서 대기하므로, 그동안 강조 없는 메뉴를 보여준다 */}
        <Suspense fallback={<SidebarMenu />}>
          <ActiveSidebarMenu />
        </Suspense>
      </nav>

      <SidebarAccount />
    </aside>
  );
}
