'use client';

import type { RefObject } from 'react';

import { ArrowLeftIcon } from '@phosphor-icons/react/dist/csr/ArrowLeft';
import { BookmarkSimpleIcon } from '@phosphor-icons/react/dist/csr/BookmarkSimple';
import Link from 'next/link';

import type { LibraryDocument } from '../_lib/library';

import { AskComposer } from './ask-composer';
import { Highlight } from './highlight';
import { useLibrary } from './library-provider';

const iconButtonClass =
  'grid size-[34px] shrink-0 place-items-center rounded-md outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring';

export function DocumentReader({
  document,
  query,
  backHref,
  titleRef,
}: {
  document: LibraryDocument;
  query: string | null;
  backHref: string;
  titleRef: RefObject<HTMLHeadingElement | null>;
}) {
  const { favoriteIds, toggleFavorite } = useLibrary();
  const isFavorite = favoriteIds.has(document.id);

  return (
    <>
      <div className="flex h-14 shrink-0 items-center gap-1.5 px-5 text-muted-foreground">
        <Link
          href={backHref}
          prefetch={false}
          onNavigate={(event) => {
            event.preventDefault();
            window.history.pushState(null, '', backHref);
          }}
          aria-label="返回列表"
          className={`${iconButtonClass} lg:hidden`}
        >
          <ArrowLeftIcon size={18} aria-hidden />
        </Link>
        <span className="mr-auto text-meta">{document.kind}</span>
        <button
          type="button"
          aria-label="收藏"
          aria-pressed={isFavorite}
          title={isFavorite ? '取消收藏' : '收藏（刷新页面后会清空）'}
          onClick={() => toggleFavorite(document.id)}
          className={`${iconButtonClass} aria-pressed:text-primary`}
        >
          <BookmarkSimpleIcon size={18} weight={isFavorite ? 'fill' : 'regular'} aria-hidden />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-auto px-5 pt-5 pb-10 lg:px-10 lg:pt-[26px]">
        <article className="mx-auto max-w-[640px]">
          <h1 ref={titleRef} tabIndex={-1} className="text-title font-bold outline-none">
            <Highlight text={document.title} query={query} />
          </h1>
          <p className="mt-2 mb-[26px] text-meta text-muted-foreground">
            {document.addedLabel}添加{document.tag && `，${document.tag}`}
          </p>
          {document.paragraphs.map((paragraph, index) => (
            <p key={index} className="mb-4 text-reading whitespace-pre-wrap text-foreground/90">
              <Highlight text={paragraph} query={query} />
            </p>
          ))}
        </article>
      </div>
      <AskComposer placeholder="就这篇资料提问" />
    </>
  );
}