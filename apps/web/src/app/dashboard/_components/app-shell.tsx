'use client';

import { PropsWithChildren, Suspense, useEffect } from 'react';

import { AccountControls } from './account-controls';
import { AddDialog } from './add-dialog';
import { AppNav } from './app-nav';
import { useLibrary } from './library-provider';
import { SearchDialog } from './search-dialog';

export function AppShell({ children }: PropsWithChildren) {
  const { isSample, openDialog, setOpenDialog } = useLibrary();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      if (openDialog === null) setOpenDialog('search');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openDialog, setOpenDialog]);

  return (
    <div className="flex h-dvh flex-col lg:flex-row">
      <div className="flex shrink-0 flex-col border-b border-sidebar-border bg-sidebar lg:w-[180px] lg:border-r lg:border-b-0 xl:w-[212px]">
        <div className="flex min-h-0 flex-1 lg:flex-col">
          <Suspense>
            <AppNav />
          </Suspense>
          <AccountControls />
        </div>
        {isSample && (
          <p className="border-t border-sidebar-border px-5 py-1.5 text-xs text-muted-foreground lg:hidden">
            当前是示例数据，仅开发环境可见
          </p>
        )}
      </div>
      {children}
      <SearchDialog />
      <AddDialog />
    </div>
  );
}