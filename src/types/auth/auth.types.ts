export type AdminRole = "OPERATOR";

/** 로그인한 어드민 */
export type AdminResponse = {
  adminId: number;
  email: string;
  /** admin1, admin2 … 로 고정 (바꾸는 API 없음) */
  name: string;
  role: AdminRole;
};

export type AdminLoginRequest = {
  email: string;
  password: string;
};
