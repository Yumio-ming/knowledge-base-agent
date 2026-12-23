import { headers } from 'next/headers';
import { MiddlewareConfig, NextRequest, NextResponse } from 'next/server';

import { auth } from '@/utils/auth';

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  if (request.nextUrl.pathname === '/') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config: MiddlewareConfig = {
  // '/dashboard/:path*' 同时匹配 /dashboard 和它的所有子路由
  matcher: ['/', '/dashboard/:path*'],
};