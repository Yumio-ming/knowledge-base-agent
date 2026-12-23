'use client';

import { SignOutIcon } from '@phosphor-icons/react/dist/csr/SignOut';
import { UserIcon } from '@phosphor-icons/react/dist/csr/User';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@yumio/ui/shadcn/dropdown-menu';
import { useEffect, useRef, useState } from 'react';

import { authClient } from '@/utils/auth-client';
import { signInPath } from '@/utils/return-path';

const SIGN_OUT_FAILED = '没能退出，请检查网络后重试。';

function useSignOut() {
  const [status, setStatus] = useState<'idle' | 'pending' | 'failed'>('idle');
  const isLeavingRef = useRef(false);

  const signOut = async () => {
    if (isLeavingRef.current) return;
    isLeavingRef.current = true;
    setStatus('pending');
    const succeeded = await authClient
      .signOut({ fetchOptions: { timeout: 15_000 } })
      .then(({ error }) => !error)
      .catch(() => false);
    if (succeeded) {
      // 整页替换，清掉内存里的资料和路由缓存
      window.location.replace('/sign-in');
      return;
    }
    isLeavingRef.current = false;
    setStatus('failed');
  };

  return { status, signOut, isLeavingRef };
}

/** 宽屏固定在侧栏底部；窄屏收进导航右侧的账户菜单。 */
export function AccountControls() {
  const { data, error, isPending } = authClient.useSession();
  const { status, signOut, isLeavingRef } = useSignOut();
  const isSignedOut = !isPending && !error && !data;

  // 在其他标签页退出或 session 过期时，这个页面也离开
  useEffect(() => {
    if (!isSignedOut || isLeavingRef.current) return;
    isLeavingRef.current = true;
    window.location.replace(signInPath(`${window.location.pathname}${window.location.search}`));
  }, [isSignedOut, isLeavingRef]);

  // 从浏览器的往返缓存恢复时不会经过服务端，重新加载一次来校验
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) window.location.reload();
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  const name = data?.user.name;
  const email = data?.user.email;
  const signOutLabel = status === 'pending' ? '正在退出…' : '退出登录';

  return (
    <>
      <div className="hidden border-t border-sidebar-border px-2.5 py-3 lg:block">
        <div className="min-h-[43px] px-2.5">
          <p className="truncate text-sm font-medium" title={name}>
            {name}
          </p>
          <p className="truncate text-xs leading-[1.6] text-muted-foreground" title={email}>
            {email}
          </p>
        </div>
        <button
          type="button"
          onClick={signOut}
          aria-disabled={status === 'pending'}
          className="mt-1 flex min-h-[34px] w-full items-center gap-2.5 rounded-md px-2.5 text-sm text-sidebar-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
          <SignOutIcon size={18} aria-hidden className="shrink-0" />
          {signOutLabel}
        </button>
        {status === 'failed' && (
          <p role="alert" className="px-2.5 pt-1 text-xs text-destructive">
            {SIGN_OUT_FAILED}
          </p>
        )}
      </div>
      <div className="flex shrink-0 items-center border-l border-sidebar-border px-2 lg:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="账户"
            className="grid size-[34px] place-items-center rounded-md text-sidebar-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <UserIcon size={18} aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <DropdownMenuLabel className="px-2.5 py-2">
              <span className="block truncate text-sm font-medium text-foreground">{name}</span>
              <span className="block truncate text-xs font-normal text-muted-foreground">{email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="min-h-11 gap-2.5 px-2.5"
              disabled={status === 'pending'}
              onSelect={(event) => {
                // 菜单留着，用来显示进度和失败提示
                event.preventDefault();
                void signOut();
              }}
            >
              <SignOutIcon size={18} aria-hidden />
              {signOutLabel}
            </DropdownMenuItem>
            {status === 'failed' && (
              <p role="alert" className="px-2.5 py-2 text-xs text-destructive">
                {SIGN_OUT_FAILED}
              </p>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </>
  );
}