'use client';

import { MagnifyingGlassIcon } from '@phosphor-icons/react/dist/csr/MagnifyingGlass';
import { Button } from '@yumio/ui/components';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@yumio/ui/shadcn/dialog';
import { useRouter } from 'next/navigation';
import { KeyboardEvent, useId, useRef, useState } from 'react';

import type { LibraryDocument } from '../_lib/library';

import { libraryHref, searchDocuments } from '../_lib/library';
import { DocumentSummary } from './document-summary';
import { useLibrary } from './library-provider';

export function SearchDialog() {
  const { openDialog, setOpenDialog } = useLibrary();
  // 选中结果后焦点交给打开的资料，不再还给搜索按钮
  const openedResult = useRef(false);

  return (
    <Dialog open={openDialog === 'search'} onOpenChange={(open) => setOpenDialog(open ? 'search' : null)}>
      <DialogContent
        showCloseButton={false}
        onCloseAutoFocus={(event) => {
          if (openedResult.current) event.preventDefault();
          openedResult.current = false;
        }}
        className="top-[12vh] translate-y-0 gap-0 overflow-hidden rounded-3xl p-0 shadow-2xl sm:max-w-[600px]"
      >
        <DialogTitle className="sr-only">搜索资料</DialogTitle>
        <DialogDescription className="sr-only">在已加载的资料里搜索标题、正文和标签</DialogDescription>
        <SearchPanel
          onOpenResult={() => {
            openedResult.current = true;
            setOpenDialog(null);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

function SearchPanel({ onOpenResult }: { onOpenResult: () => void }) {
  const { documents } = useLibrary();
  const router = useRouter();
  const listId = useId();
  const [input, setInput] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const query = input.trim();
  const results = searchDocuments(documents, query);

  const optionId = (index: number) => `${listId}-${index}`;

  const openResult = (document: LibraryDocument) => {
    router.push(libraryHref('/dashboard', { doc: document.id, q: query }));
    onOpenResult();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    // 中文输入法选词时的回车和方向键不归搜索处理
    if (event.nativeEvent.isComposing || results.length === 0) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      openResult(results[activeIndex]);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = (activeIndex + step + results.length) % results.length;
      setActiveIndex(next);
      document.getElementById(optionId(next))?.scrollIntoView({ block: 'nearest' });
    }
  };

  return (
    <>
      <div className="flex h-[58px] items-center gap-3 border-b px-[18px]">
        <MagnifyingGlassIcon size={18} aria-hidden className="shrink-0" />
        <input
          autoFocus
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-label="搜索"
          aria-expanded={results.length > 0}
          aria-controls={listId}
          aria-activedescendant={results.length > 0 ? optionId(activeIndex) : undefined}
          autoComplete="off"
          placeholder="搜索标题、正文或标签"
          className="min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-muted-foreground"
        />
        <DialogClose asChild>
          <Button variant="outline" className="border-input px-3.5">
            关闭
          </Button>
        </DialogClose>
      </div>
      <div className="max-h-[380px] overflow-auto p-2">
        <div id={listId} role="listbox" aria-label="搜索结果">
          {results.map((item, index) => (
            <div
              key={item.id}
              id={optionId(index)}
              role="option"
              aria-selected={index === activeIndex}
              onClick={() => openResult(item)}
              onMouseMove={() => setActiveIndex(index)}
              className="cursor-pointer rounded-xl px-2.5 py-3 aria-selected:bg-accent"
            >
              <DocumentSummary document={item} query={query} wrap />
            </div>
          ))}
        </div>
        {results.length === 0 && (
          <p role="status" className="p-[30px] text-center text-sm text-muted-foreground">
            {documents.length === 0 ? '资料库还是空的，没有可搜索的内容' : `没有找到“${query}”`}
          </p>
        )}
      </div>
    </>
  );
}