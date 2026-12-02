import Image from "next/image";

import appIcon from "@/assets/images/app-icon.svg";

// 입력하는 대로 실제 푸시 모양을 보여준다
export function PushPreview({ title, body }: { title: string; body: string }) {
  return (
    <section
      aria-label="미리보기"
      className="flex w-[424px] shrink-0 flex-col gap-4 rounded-md border border-grey-200 bg-white p-6"
    >
      <h2 className="text-[16px]/[1.4] font-bold text-strong">미리보기</h2>
      <div className="rounded-md bg-green-50 p-5">
        <div className="flex flex-col gap-1.5 rounded-md bg-white p-4">
          <div className="flex items-center gap-2">
            <Image src={appIcon} alt="" width={22} height={22} />
            <span className="text-[12px]/[1.4] text-tertiary">
              도착까지 · 지금
            </span>
          </div>
          <p className="text-[14px]/[1.4] font-bold break-all text-strong">
            {title || "제목"}
          </p>
          <p className="text-[13px]/[1.4] break-all text-secondary">
            {body || "본문"}
          </p>
        </div>
      </div>
    </section>
  );
}
