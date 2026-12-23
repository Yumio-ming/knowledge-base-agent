import { PropsWithChildren } from 'react';

import { AppShell } from './_components/app-shell';
import { LibraryProvider } from './_components/library-provider';
import { loadDocuments } from './_data/load-documents';

export default async function Layout({ children }: PropsWithChildren) {
  const { documents, isSample } = await loadDocuments();

  return (
    <LibraryProvider documents={documents} isSample={isSample}>
      <AppShell>{children}</AppShell>
    </LibraryProvider>
  );
}