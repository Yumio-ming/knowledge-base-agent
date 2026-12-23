import type { LibraryDocument } from '../_lib/library';

import { includesText } from '../_lib/library';
import { Highlight } from './highlight';

/** 列表和搜索结果共用的一条资料：标题、一段原文、类型与时间。 */
export function DocumentSummary({
  document,
  query,
  wrap = false,
}: {
  document: LibraryDocument;
  query?: string;
  wrap?: boolean;
}) {
  const { title, kind, addedLabel, paragraphs } = document;
  const excerpt = (query && paragraphs.find((text) => includesText(text, query))) || paragraphs[0];

  return (
    <>
      <span className="block text-[14.5px] leading-[1.6] font-semibold">
        <Highlight text={title} query={query} />
      </span>
      <span className={`mt-px mb-1 block text-meta text-muted-foreground ${wrap ? '' : 'truncate'}`}>
        <Highlight text={excerpt} query={query} />
      </span>
      <span className="block text-xs leading-[22px] text-muted-foreground">
        {kind}，{addedLabel}
      </span>
    </>
  );
}