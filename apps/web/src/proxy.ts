import { headers } from 'next/headers';
import { MiddlewareConfig, NextRequest, NextResponse } from 'next/server';

import { auth } from '@/utils/auth';
import { DEFAULT_PATH, safeReturnPath, signInPath } from '@/utils/return-path';

async function getSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;

  if (pathname === '/sign-in') {
    // 查不到 session（例如数据库不可用）时照常显示登录页，由表单提示错误
    const session = await getSession().catch(() => null);
    return session
      ? NextResponse.redirect(new URL(safeReturnPath(searchParams.get('next')), request.url))
      : NextResponse.next();
  }

  const session = await getSession();

  if (!session) {
    return NextResponse.redirect(new URL(signInPath(`${pathname}${search}`), request.url));
  }

  if (pathname === '/') {
    return NextResponse.redirect(new URL(DEFAULT_PATH, request.url));
  }

  // 需要登录的页面不进浏览器缓存，退出后按后退必须重新经过上面的校验
  const response = NextResponse.next();
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config: MiddlewareConfig = {
  // '/dashboard/:path*' 同时匹配 /dashboard 和它的所有子路由
  matcher: ['/', '/sign-in', '/dashboard/:path*'],
};