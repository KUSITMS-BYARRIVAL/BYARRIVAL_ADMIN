"use client";

import { useEffect, useState } from "react";

/** 입력이 delay(ms) 동안 멈추면 그 값을 돌려준다 (검색어를 칠 때마다 요청하지 않게) */
export function useDebouncedValue<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}
