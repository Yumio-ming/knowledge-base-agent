import type { Metadata } from 'next';

import { TooltipProvider } from '@yumio/ui/shadcn/tooltip';
import '@yumio/ui/globals.css';
import { Noto_Sans_SC } from 'next/font/google';

// 中文字形按 unicode-range 分片加载，没有可预加载的 subset，所以关闭 preload。
const notoSansSC = Noto_Sans_SC({
  variable: '--font-noto-sans-sc',
  preload: false,
});

export const metadata: Metadata = {
  title: { default: '知序', template: '%s - 知序' },
  description: '个人知识库：保存资料，阅读原文，按来源核对。',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="zh-CN" className={`${notoSansSC.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}