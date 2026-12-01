"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/button/button";
import { TextField } from "@/components/text-field/text-field";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginForm() {
  const [emailError, setEmailError] = useState<string>();

  // shortcut: 형식 검사까지만. 실패 횟수(n/5) · 10분 잠금 · 로딩 · 성공 이동은 인증 API 연동 때 붙인다
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setEmailError(
      EMAIL_PATTERN.test(String(email))
        ? undefined
        : "이메일 형식을 확인해주세요",
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-5"
    >
      <TextField
        label="이메일"
        name="email"
        type="email"
        autoComplete="username"
        error={emailError}
        onChange={() => setEmailError(undefined)}
      />
      <TextField
        label="비밀번호"
        name="password"
        type="password"
        autoComplete="current-password"
      />
      <Button type="submit">로그인</Button>
    </form>
  );
}
