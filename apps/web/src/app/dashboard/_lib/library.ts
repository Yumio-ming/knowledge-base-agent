export interface LibraryDocument {
  id: string;
  title: string;
  kind: '笔记' | '网页' | 'PDF' | 'Markdown';
  /** 已格式化的添加时间，例如“12 月 4 日” */
  addedLabel: string;
  tag?: string;
  paragraphs: string[];
}

export interface TagCount {
  name: string;
  count: number;
}

export function countTags(documents: LibraryDocument[]): TagCount[] {
  const counts = new Map<string, number>();
  for (const { tag } of documents) {
    if (tag) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts].map(([name, count]) => ({ name, count }));
}

export function includesText(text: string, query: string) {
  return text.toLowerCase().includes(query.toLowerCase());
}

/** 只在已加载的资料里匹配标题、正文和标签。 */
export function searchDocuments(documents: LibraryDocument[], query: string) {
  if (!query) return documents;
  return documents.filter(({ title, tag, paragraphs }) =>
    [title, tag ?? '', ...paragraphs].some((text) => includesText(text, query)),
  );
}

export function libraryHref(pathname: string, params: { tag?: string | null; doc?: string; q?: string }) {
  const search = new URLSearchParams();
  if (params.tag) search.set('tag', params.tag);
  if (params.doc) search.set('doc', params.doc);
  if (params.q) search.set('q', params.q);
  const query = search.toString();
  return query ? `${pathname}?${query}` : pathname;
}