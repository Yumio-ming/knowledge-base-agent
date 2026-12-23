/** 用黄色标出原文里与 query 相同的文字，不区分大小写。 */
export function Highlight({ text, query }: { text: string; query?: string | null }) {
  if (!query) return text;
  const pattern = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  // 带捕获组的 split：奇数位是匹配到的原文
  return text.split(pattern).map((part, index) =>
    index % 2 === 1 ? (
      <mark key={index} className="bg-highlight py-0.5 text-inherit">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}