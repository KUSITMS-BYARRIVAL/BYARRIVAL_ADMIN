"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** 토스트를 보여주는 시간 (ms) */
export const TOAST_DURATION = 2500;

// shortcut: 화면마다 상태를 따로 둔다. 화면을 옮겨도 남아야 하는 토스트가 생기면 전역 상태로 올린다
export function useToast() {
  const [message, setMessage] = useState<string>();
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showToast = useCallback((next: string) => {
    clearTimeout(timerRef.current);
    setMessage(next);
    timerRef.current = setTimeout(() => setMessage(undefined), TOAST_DURATION);
  }, []);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return { message, showToast };
}
