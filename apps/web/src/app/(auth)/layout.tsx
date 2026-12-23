import { PropsWithChildren } from 'react';

export default function Layout({ children }: PropsWithChildren) {
  return (
    // 顶部留白固定，切换模式或出现错误时标题不会上下跳动
    <main className="mx-auto w-full max-w-[400px] px-5 pt-14 pb-10 sm:pt-[16vh]">
      <p className="text-[17px] leading-[1.6] font-bold">知序</p>
      {children}
    </main>
  );
}