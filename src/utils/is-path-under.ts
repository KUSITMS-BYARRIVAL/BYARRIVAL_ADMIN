/** pathname이 base 자신이거나 그 하위 경로인지 (/articles → /articles, /articles/1 O · /articles-archive X) */
export function isPathUnder(pathname: string, base: string) {
  return pathname === base || pathname.startsWith(`${base}/`);
}
