import { redirect } from "next/navigation";

// shortcut: 로그인 상태를 아직 모르므로 항상 로그인으로 보낸다. 인증 연동 때 기사 목록(ADM-S02)으로 분기
export default function Home() {
  redirect("/login");
}
