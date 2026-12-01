import Image from "next/image";

import check from "@/assets/images/check.svg";
import { cn } from "@/lib/cn";

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** 스크린리더용 이름 (예: 한국은행, 기준금리 동결 선택) */
  label: string;
};

// Figma checkbox/on · off (18px)
export function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      // 표 행 클릭(상세 이동)과 겹치지 않게 막는다
      onClick={(event) => {
        event.stopPropagation();
        onChange(!checked);
      }}
      className={cn(
        "flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border-[1.5px] border-grey-300 bg-white",
        checked && "border-green-500 bg-green-500",
      )}
    >
      {checked && <Image src={check} alt="" width={12} height={12} />}
    </button>
  );
}
