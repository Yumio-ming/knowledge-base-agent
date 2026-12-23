import type { Metadata } from 'next';

import { AskComposer } from '../_components/ask-composer';

export const metadata: Metadata = { title: '问答' };

export default function AskPage() {
  return (
    <main className="flex min-h-0 min-w-0 flex-1 flex-col">
      <div className="m-auto max-w-[420px] px-6 py-10 text-center">
        <h1 className="text-heading font-bold">想从资料里找什么？</h1>
        <p className="mt-1.5 text-[15px] text-muted-foreground">回答会依据你保存的资料，并能点开原文。</p>
      </div>
      <AskComposer placeholder="输入问题" />
    </main>
  );
}