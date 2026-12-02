import { useId, type ComponentProps } from "react";

import { cn } from "@/lib/cn";

type TextareaProps = Omit<ComponentProps<"textarea">, "value"> & {
  label: string;
  /** 라벨을 화면에서 숨기고 스크린리더에만 읽힌다 (묶음 제목이 따로 있을 때) */
  isLabelHidden?: boolean;
  /** 라벨 옆 회색 안내 (예: (기타 선택 시 필수)) */
  hint?: string;
  value: string;
  maxLength: number;
  /** 있으면 테두리를 빨갛게 하고 아래에 보여준다 */
  error?: string;
};

// Figma textarea: 라벨 · 여러 줄 입력 · 글자 수(n / 최대)
export function Textarea({
  label,
  isLabelHidden = false,
  hint,
  value,
  maxLength,
  error,
  className,
  ...props
}: TextareaProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className={cn("flex items-center gap-1.5", isLabelHidden && "sr-only")}
      >
        <span className="text-[13px] font-bold text-secondary">{label}</span>
        {hint && <span className="text-[12px] text-tertiary">{hint}</span>}
      </label>
      <div
        className={cn(
          "flex h-[76px] flex-col rounded-[12px] border border-grey-200 bg-white p-3.5 focus-within:border-grey-800",
          error && "border-red-200 focus-within:border-red-500",
        )}
      >
        <textarea
          {...props}
          id={id}
          value={value}
          maxLength={maxLength}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className="flex-1 resize-none text-[14px] outline-hidden placeholder:text-tertiary"
        />
        <p aria-hidden className="text-right text-[12px] text-tertiary">
          {value.length} / {maxLength}
        </p>
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-[12px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
