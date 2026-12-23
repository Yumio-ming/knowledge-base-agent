'use client';

import { BooksIcon } from '@phosphor-icons/react/dist/csr/Books';
import { PlusIcon } from '@phosphor-icons/react/dist/csr/Plus';
import { Button } from '@yumio/ui/components';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { libraryHref } from '../_lib/library';
import { DocumentReader } from './document-reader';
import { DocumentSummary } from './document-summary';
import { useLibrary } from './library-provider';

/** 与 Tailwind 的 lg 断点一致：低于它时列表和阅读分开显示 */
const SINGLE_PANE = '(max-width: 1023.98px)';

export function LibraryView({ scope }: { scope: 'all' | 'favorites' }) {
  const { documents, favoriteIds, setOpenDialog } = useLibrary();
  const params = useSearchParams();
  const tag = scope === 'all' ? params.get('tag') : null;
  const requestedId = params.get('doc');
  const query = params.get('q');

  const isFavorites = scope === 'favorites';
  const pathname = isFavorites ? '/dashboard/favorites' : '/dashboard';
  const visible = documents.filter((item) => (isFavorites ? favoriteIds.has(item.id) : !tag || item.tag === tag));
  const requested = visible.find((item) => item.id === requestedId);
  // 宽屏总有一篇打开；窄屏只有明确点开时才进入阅读
  const current = requested ?? visible[0];
  const isReading = requested !== undefined;

  const titleRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const previousId = useRef(requested?.id);
  const openId = requested?.id;

  // 窄屏切换列表与阅读、或从搜索打开时，原来的焦点会随界面消失，这里把它接到新内容上
  useEffect(() => {
    const before = previousId.current;
    previousId.current = openId;
    if (before === openId) return;
    const singlePane = window.matchMedia(SINGLE_PANE).matches;
    if (openId && (singlePane || query)) {
      titleRef.current?.focus();
    } else if (!openId && before && singlePane) {
      listRef.current?.querySelector<HTMLElement>(`[data-document-id="${CSS.escape(before)}"]`)?.focus();
    }
  }, [openId, query]);

  if (documents.length === 0) {
    return (
      <main className="flex min-h-0 min-w-0 flex-1 overflow-auto">
        <div className="m-auto max-w-[420px] px-6 py-10 text-center">
          <BooksIcon size={34} aria-hidden className="mx-auto text-muted-foreground" />
          <h1 className="mt-3.5 mb-1.5 text-heading font-bold">资料库还是空的</h1>
          <p className="mb-5 text-[15px] text-muted-foreground">这里会显示你添加的文件、网页和笔记。</p>
          <Button className="px-3.5" onClick={() => setOpenDialog('add')}>
            <PlusIcon aria-hidden />
            添加资料
          </Button>
        </div>
      </main>
    );
  }

  return (
    <>
      <section
        aria-label="资料列表"
        className={`min-h-0 flex-1 flex-col border-border lg:flex lg:w-[300px] lg:flex-none lg:border-r xl:w-[368px] ${
          isReading ? 'hidden' : 'flex'
        }`}
      >
        <div className="flex h-14 shrink-0 items-center gap-3 px-[18px]">
          <h1 className="mr-auto truncate text-base font-semibold">{isFavorites ? '收藏' : (tag ?? '全部资料')}</h1>
          <Button className="px-3.5" onClick={() => setOpenDialog('add')}>
            <PlusIcon aria-hidden />
            添加
          </Button>
        </div>
        {isFavorites && visible.length > 0 && (
          <p className="px-[18px] pb-2 text-xs text-muted-foreground">收藏还不能保存，刷新页面后会清空。</p>
        )}
        {visible.length > 0 ? (
          <ul ref={listRef} className="min-h-0 overflow-auto px-2 pb-4">
            {visible.map((item) => (
              <li key={item.id}>
                <Link
                  href={libraryHref(pathname, { tag, doc: item.id })}
                  prefetch={false}
                  onNavigate={(event) => {
                    // 数据都在内存里，只更新地址，不必再请求服务端
                    event.preventDefault();
                    window.history.pushState(null, '', libraryHref(pathname, { tag, doc: item.id }));
                  }}
                  data-document-id={item.id}
                  aria-current={item === current ? 'true' : undefined}
                  className="block rounded-xl px-2.5 py-3 outline-none hover:bg-sidebar focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-[current=true]:bg-accent"
                >
                  <DocumentSummary document={item} />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="m-auto max-w-[420px] px-6 py-10 text-center">
            <h2 className="mb-1.5 text-heading font-bold">{isFavorites ? '还没有收藏' : '没有这个标签的资料'}</h2>
            <p className="text-[15px] text-muted-foreground">
              {isFavorites
                ? '阅读时点右上角的书签，就会出现在这里。收藏还不能保存，刷新页面后会清空。'
                : '可以从导航里换一个标签，或回到全部资料。'}
            </p>
          </div>
        )}
      </section>
      <main className={`min-h-0 min-w-0 flex-1 flex-col lg:flex ${isReading ? 'flex' : 'hidden'}`}>
        {current && (
          <DocumentReader
            key={current.id}
            document={current}
            query={isReading ? query : null}
            backHref={libraryHref(pathname, { tag })}
            titleRef={titleRef}
          />
        )}
      </main>
    </>
  );
}