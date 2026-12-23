import type { Metadata } from 'next';

import { Suspense } from 'react';

import { LibraryView } from './_components/library-view';

export const metadata: Metadata = { title: '全部资料' };

export default function DashboardPage() {
  return (
    <Suspense>
      <LibraryView scope="all" />
    </Suspense>
  );
}