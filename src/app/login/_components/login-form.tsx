"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/button/button";
import { TextField } from "@/components/text-field/text-field";
import { useAdminLogin } from "@/hooks/mutations/use-admin-login";
import { isValidEmail } from "@/utils/is-valid-email";

export function LoginForm() {
  const router = useRouter();
  const login = useAdminLogin();
  const [emailError, setEmailError] = useState<string>();

  // 실패 횟수(n/5) · 잠금 안내는 서버 메시지를 그대로 보여준다 (에러 코드가 Swagger에 없음)
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    if (!isValidEmail(email)) {
      setEmailError("이메일 형식을 확인해주세요");
      return;
    }
    login.mutate(
      { email, password: String(form.get("password")) },
      { onSuccess: () => router.replace("/articles") },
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
        onChange={() => {
          setEmailError(undefined);
          login.reset();
        }}
      />
      <TextField
        label="비밀번호"
        name="password"
        type="password"
        autoComplete="current-password"
        error={login.error?.message}
        onChange={() => login.reset()}
      />
      <Button type="submit" isLoading={login.isPending}>
        로그인
      </Button>
    </form>
  );
}
