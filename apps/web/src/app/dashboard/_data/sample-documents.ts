import type { LibraryDocument } from '../_lib/library';

// 虚构的示例资料，只在开发环境且设置 ZHIXU_SAMPLE_DATA=1 时加载，见 load-documents.ts。
export const sampleDocuments: LibraryDocument[] = [
  {
    id: '1',
    title: '深度工作：如何建立专注的节奏',
    kind: '笔记',
    addedLabel: '今天 10:42',
    tag: '工作方法',
    paragraphs: [
      '为重要任务留出完整时段，减少来回切换。',
      '每天先定一个九十分钟的时段，关掉通知，只做一件事。时段结束后再统一回消息。',
      '一周后回看记录，留下真正能坚持的时间点。',
    ],
  },
  {
    id: '2',
    title: '好的设计系统，先解决一致性',
    kind: '网页',
    addedLabel: '昨天 16:08',
    tag: '产品设计',
    paragraphs: [
      '清晰的约束能让团队更快做决定，也让产品更好懂。',
      '组件不只是视觉复用。先统一颜色、字号和间距，再讨论单个组件的样子。',
    ],
  },
  {
    id: '3',
    title: '习惯与环境设计',
    kind: '笔记',
    addedLabel: '昨天 09:15',
    tag: '工作方法',
    paragraphs: [
      '让想做的事更容易开始，让不想做的事多一步阻力。',
      '把书放在桌面，把手机放到另一个房间。环境比意志力可靠。',
    ],
  },
  {
    id: '4',
    title: '技术写作的清晰原则',
    kind: '网页',
    addedLabel: '12 月 6 日',
    tag: '产品设计',
    paragraphs: ['先说读者需要做什么，再解释为什么。', '具体例子比抽象原则更容易被记住。'],
  },
  {
    id: '5',
    title: 'RAG 工程实践：从检索开始',
    kind: 'PDF',
    addedLabel: '12 月 4 日',
    tag: 'AI 工程',
    paragraphs: [
      '很多团队一开始就调提示词，但回答质量往往先受召回质量限制。如果相关段落没有被找出来，模型再强也只能猜。',
      '先从真实使用场景里收集三十到五十个问题，为每个问题标出应该命中的原文段落。',
      '之后每次改动都用同一组问题比较：切分、检索，最后是重排。',
    ],
  },
  {
    id: '6',
    title: 'PostgreSQL 索引备忘',
    kind: 'Markdown',
    addedLabel: '12 月 2 日',
    tag: '数据库',
    paragraphs: ['先根据真实查询模式选择索引，再用执行计划验证。', '索引能加快读取，也会增加写入成本。'],
  },
  {
    id: '7',
    title: '向量检索的评测方法',
    kind: 'PDF',
    addedLabel: '12 月 1 日',
    tag: 'AI 工程',
    paragraphs: ['把召回率和排序质量分开看，问题会清楚很多。', '先看前十条里有没有正确段落，再看正确段落排在第几。'],
  },
];