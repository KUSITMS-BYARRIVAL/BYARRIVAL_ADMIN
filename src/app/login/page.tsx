import type { Metadata } from "next";
import Image from "next/image";

import appIcon from "@/assets/images/app-icon.svg";
import logo from "@/assets/images/logo.svg";
import station from "@/assets/images/station.svg";

import { LoginForm } from "./_components/login-form";

export const metadata: Metadata = {
  title: "로그인 | 도착까지 어드민",
};

// 노선 위 역 위치 (화면 폭 1440 기준 120 · 360 · 1080 · 1320px)
const STATION_POSITIONS = [
  "left-[8.333%]",
  "left-1/4",
  "left-3/4",
  "left-[91.667%]",
];

// ADM-S01 어드민 로그인
export default function LoginPage() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-surface">
      <div
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 bg-green-200"
      >
        {STATION_POSITIONS.map((position) => (
          <Image
            key={position}
            src={station}
            alt=""
            width={24}
            height={24}
            className={`absolute top-1/2 -translate-1/2 ${position}`}
          />
        ))}
      </div>

      <section className="relative flex w-full max-w-[440px] flex-col items-center gap-5 rounded-3xl border border-grey-200 bg-white p-10">
        <h1 className="flex items-center gap-3">
          <Image src={appIcon} alt="" width={56} height={56} />
          <Image src={logo} alt="도착까지" width={120} height={34} />
          <span className="flex h-[22px] items-center rounded-full bg-green-100 px-2.5 text-[11px]/[1.4] font-bold text-brand">
            ADMIN
          </span>
        </h1>
        <LoginForm />
      </section>
    </main>
  );
}
