import type { ReactNode } from "react";

// 작성 폼의 묶음 제목 + 입력들 (입력마다 숨긴 라벨이 있어 제목은 스크린리더에서 뺀다)
export function FormGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p aria-hidden className="text-[13px]/[1.4] font-bold text-secondary">
        {title}
      </p>
      {children}
    </div>
  );
}
