import { AdminBadge } from "./_components/admin-badge";
import { Sidebar } from "./_components/sidebar";

// 로그인 후 모든 화면 공통 틀: 왼쪽 사이드바 + 오른쪽 본문(페이지 헤더는 각 페이지가 PageHeader로 그린다)
export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-1">
      <Sidebar />
      <main className="relative min-w-0 flex-1 bg-default px-10 pt-6 pb-10">
        <AdminBadge />
        {children}
      </main>
    </div>
  );
}
