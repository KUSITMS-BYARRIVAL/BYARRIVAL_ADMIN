import { useId, type ComponentProps } from "react";

import { cn } from "@/lib/cn";

type TextFieldProps = ComponentProps<"input"> & {
  label: string;
  /** 있으면 테두리를 빨갛게 하고 입력창 아래에 보여준다 */
  error?: string;
};

// Figma field: 라벨 + 입력창 + 오류 문구
export function TextField({
  label,
  error,
  className,
  ...props
}: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="text-[13px]/[1.4] font-medium text-secondary"
      >
        {label}
      </label>
      <input
        {...props}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "h-12 rounded-[12px] border border-grey-200 bg-white px-3.5 text-[14px]/[1.4] outline-hidden focus:border-grey-800",
          error && "border-red-500 focus:border-red-500",
        )}
      />
      {error && (
        // 제출 시 생기는 오류라 입력창에 포커스가 없어도 스크린리더가 읽도록 alert
        <p id={errorId} role="alert" className="text-caption1-r text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
