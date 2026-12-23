'use client';

import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

import type { LibraryDocument } from '../_lib/library';

interface LibraryContextValue {
  documents: LibraryDocument[];
  isSample: boolean;
  /** 只存在于内存，刷新页面后清空 */
  favoriteIds: ReadonlySet<string>;
  toggleFavorite: (id: string) => void;
  openDialog: 'search' | 'add' | null;
  setOpenDialog: (dialog: 'search' | 'add' | null) => void;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

export function LibraryProvider({
  documents,
  isSample,
  children,
}: PropsWithChildren<{ documents: LibraryDocument[]; isSample: boolean }>) {
  const [favoriteIds, setFavoriteIds] = useState<ReadonlySet<string>>(new Set());
  const [openDialog, setOpenDialog] = useState<'search' | 'add' | null>(null);

  const value = useMemo<LibraryContextValue>(
    () => ({
      documents,
      isSample,
      favoriteIds,
      toggleFavorite: (id) =>
        setFavoriteIds((current) => {
          const next = new Set(current);
          if (!next.delete(id)) next.add(id);
          return next;
        }),
      openDialog,
      setOpenDialog,
    }),
    [documents, isSample, favoriteIds, openDialog],
  );

  return <LibraryContext value={value}>{children}</LibraryContext>;
}

export function useLibrary() {
  const value = useContext(LibraryContext);
  if (!value) throw new Error('useLibrary 必须在 LibraryProvider 内使用');
  return value;
}