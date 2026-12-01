const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** 로그인 이메일 형식 검사. 앞뒤 공백은 허용하지 않는다 (입력값 그대로 서버로 보내므로) */
export function isValidEmail(value: string) {
  return EMAIL_PATTERN.test(value);
}
