'use client';

import type { Icon } from '@phosphor-icons/react/dist/lib/types';

import { BookmarkSimpleIcon } from '@phosphor-icons/react/dist/csr/BookmarkSimple';
import { BooksIcon } from '@phosphor-icons/react/dist/csr/Books';
import { ChatTeardropTextIcon } from '@phosphor-icons/react/dist/csr/ChatTeardropText';
import { HashIcon } from '@phosphor-icons/react/dist/csr/Hash';
import { MagnifyingGlassIcon } from '@phosphor-icons/react/dist/csr/MagnifyingGlass';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

import { countTags, libraryHref } from '../_lib/library';
import { useLibrary } from './library-provider';

const itemClass =
  'flex min-h-[34px] w-auto shrink-0 items-center gap-2.5 rounded-md px-2.5 text-sm whitespace-nowrap text-sidebar-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-medium aria-[current=page]:text-sidebar-accent-foreground lg:w-full';
const trailingClass = 'ml-auto hidden text-xs font-normal text-muted-foreground lg:inline';

function NavLink({
  href,
  icon: IconComponent,
  label,
  count,
  current,
}: {
  href: string;
  icon: Icon;
  label: string;
  count?: number;
  current: boolean;
}) {
  return (
    <Link href={href} className={itemClass} aria-current={current ? 'page' : undefined}>
      <IconComponent size={18} aria-hidden className="shrink-0" />
      <span className="truncate">{label}</span>
      {count !== undefined && (
        <span className={trailingClass} aria-label={`${count} 篇`}>
          {count}
        </span>
      )}
    </Link>
  );
}

export function AppNav() {
  const { documents, isSample, favoriteIds, setOpenDialog } = useLibrary();
  const pathname = usePathname();
  const activeTag = useSearchParams().get('tag');
  const tags = countTags(documents);
  const inLibrary = pathname === '/dashboard';

  return (
    <nav
      aria-label="主导航"
      className="flex min-h-0 min-w-0 flex-1 gap-0.5 overflow-auto p-2 lg:flex-col lg:px-2.5 lg:py-4"
    >
      <div className="hidden items-baseline justify-between px-2.5 pb-3.5 lg:flex">
        <strong className="text-[17px] leading-[1.6] font-bold">知序</strong>
        {isSample && <span className="text-xs text-muted-foreground">示例数据</span>}
      </div>
      <button type="button" className={itemClass} onClick={() => setOpenDialog('search')}>
        <MagnifyingGlassIcon size={18} aria-hidden className="shrink-0" />
        搜索
        <kbd className={`${trailingClass} font-sans`}>Ctrl K</kbd>
      </button>
      <NavLink href="/dashboard/ask" icon={ChatTeardropTextIcon} label="问答" current={pathname === '/dashboard/ask'} />
      <NavLink
        href="/dashboard"
        icon={BooksIcon}
        label="全部资料"
        count={documents.length}
        current={inLibrary && !activeTag}
      />
      <NavLink
        href="/dashboard/favorites"
        icon={BookmarkSimpleIcon}
        label="收藏"
        count={favoriteIds.size}
        current={pathname === '/dashboard/favorites'}
      />
      {tags.length > 0 && (
        <h2 className="hidden px-2.5 pt-5 pb-1.5 text-xs font-medium text-muted-foreground lg:block">标签</h2>
      )}
      {tags.map(({ name, count }) => (
        <NavLink
          key={name}
          href={libraryHref('/dashboard', { tag: name })}
          icon={HashIcon}
          label={name}
          count={count}
          current={inLibrary && activeTag === name}
        />
      ))}
    </nav>
  );
}