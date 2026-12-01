import { Sidebar } from "./_components/sidebar";

// 로그인 후 모든 화면 공통 틀: 왼쪽 사이드바 + 오른쪽 본문(페이지 헤더는 각 페이지가 PageHeader로 그린다)
export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-1">
      <Sidebar />
      <main className="relative min-w-0 flex-1 bg-surface px-10 pt-6 pb-10">
        {/* shortcut: 인증 연동 전 고정 값. 연동 때 로그인한 운영자 이름으로 교체 */}
        <div className="absolute top-8 right-10 flex items-center gap-2.5">
          <span
            aria-hidden
            className="flex size-9 items-center justify-center rounded-full bg-green-100 text-[14px]/[1.4] font-bold text-brand"
          >
            A
          </span>
          <span className="text-[14px]/[1.4] font-medium">운영자 A</span>
        </div>
        {children}
      </main>
    </div>
  );
}
