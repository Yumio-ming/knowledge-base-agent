export const DEFAULT_PATH = '/dashboard';

/**
 * 登录后要回到的地址。只接受站内的 /dashboard 及其子路由，其余一律回到资料库，
 * 既防止跳到外站，也避免跳回 /sign-in 造成循环。
 */
export function safeReturnPath(value: string | null | undefined) {
  if (!value) return DEFAULT_PATH;
  const base = 'http://internal.invalid';
  let url: URL;
  try {
    url = new URL(value, base);
  } catch {
    return DEFAULT_PATH;
  }
  const inDashboard = url.pathname === DEFAULT_PATH || url.pathname.startsWith(`${DEFAULT_PATH}/`);
  return url.origin === base && inDashboard ? `${url.pathname}${url.search}` : DEFAULT_PATH;
}

export function signInPath(from: string) {
  const target = safeReturnPath(from);
  return target === DEFAULT_PATH ? '/sign-in' : `/sign-in?next=${encodeURIComponent(target)}`;
}