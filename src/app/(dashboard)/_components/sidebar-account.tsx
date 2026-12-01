"use client";

import { useRouter } from "next/navigation";

import { useAdminLogout } from "@/hooks/mutations/use-admin-logout";
import { useGetAdminMe } from "@/hooks/queries/use-get-admin-me";

// 사이드바 아래 계정: 이메일 · 로그아웃
export function SidebarAccount() {
  const router = useRouter();
  const { data: admin } = useGetAdminMe();
  const logout = useAdminLogout();

  return (
    <div className="mt-auto flex flex-col items-start gap-[5px] px-2">
      <p className="text-caption1-r text-tertiary">{admin?.email}</p>
      <button
        type="button"
        disabled={logout.isPending}
        // 서버 로그아웃이 실패해도(이미 만료 등) 로그인 화면으로 보낸다
        onClick={() =>
          logout.mutate(undefined, {
            onSettled: () => router.replace("/login"),
          })
        }
        className="text-caption1-m text-secondary"
      >
        로그아웃
      </button>
    </div>
  );
}
