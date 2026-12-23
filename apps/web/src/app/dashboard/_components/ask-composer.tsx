'use client';

import { ArrowUpIcon } from '@phosphor-icons/react/dist/csr/ArrowUp';
import { useId } from 'react';

/** 问答接口还不存在：输入和发送都禁用，并在旁边写明原因。 */
export function AskComposer({ placeholder }: { placeholder: string }) {
  const noteId = useId();

  return (
    <div className="shrink-0 px-4 pb-4 lg:px-10 lg:pb-6">
      <div className="mx-auto max-w-[640px]">
        <div className="flex h-[50px] items-center rounded-2xl border border-input pr-2 pl-4">
          <input
            disabled
            placeholder={placeholder}
            aria-label={placeholder}
            aria-describedby={noteId}
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
          />
          <button
            type="button"
            disabled
            aria-label="发送"
            aria-describedby={noteId}
            className="grid size-[34px] place-items-center rounded-md bg-secondary text-muted-foreground disabled:cursor-not-allowed"
          >
            <ArrowUpIcon size={18} aria-hidden />
          </button>
        </div>
        <p id={noteId} className="mt-2 text-xs text-muted-foreground">
          问答尚未接通，暂时不能提问。
        </p>
      </div>
    </div>
  );
}