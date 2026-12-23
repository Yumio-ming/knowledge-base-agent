import type { Metadata } from 'next';

import { Suspense } from 'react';

import { LibraryView } from '../_components/library-view';

export const metadata: Metadata = { title: '收藏' };

export default function FavoritesPage() {
  return (
    <Suspense>
      <LibraryView scope="favorites" />
    </Suspense>
  );
}