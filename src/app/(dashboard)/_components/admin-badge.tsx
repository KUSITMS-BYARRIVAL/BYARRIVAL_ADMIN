"use client";

import { useGetAdminMe } from "@/hooks/queries/use-get-admin-me";

// 본문 오른쪽 위 로그인한 운영자: 이름 첫 글자 · 이름
export function AdminBadge() {
  const { data: admin } = useGetAdminMe();
  if (!admin) return null;
  return (
    <div className="absolute top-8 right-10 flex items-center gap-2.5">
      <span
        aria-hidden
        className="flex size-9 items-center justify-center rounded-full bg-green-100 text-[14px]/[1.4] font-bold text-brand"
      >
        {admin.name[0]?.toUpperCase()}
      </span>
      <span className="text-[14px]/[1.4] font-medium">{admin.name}</span>
    </div>
  );
}
