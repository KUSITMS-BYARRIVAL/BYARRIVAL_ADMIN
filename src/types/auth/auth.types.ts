export type AdminRole = "OPERATOR";

/** 로그인한 어드민 */
export type AdminResponse = {
  adminId: number;
  email: string;
  role: AdminRole;
};

export type AdminLoginRequest = {
  email: string;
  password: string;
};
