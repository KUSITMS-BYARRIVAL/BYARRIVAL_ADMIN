import { redirect } from "next/navigation";

// 로그인하지 않았으면 기사 목록의 첫 요청이 401이 되어 로그인으로 보내진다
export default function Home() {
  redirect("/articles");
}
