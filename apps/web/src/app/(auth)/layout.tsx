import { PropsWithChildren } from 'react';

export default function layout({ children }: PropsWithChildren) {
  return (
    <div>
      <main className="flex min-h-screen min-w-screen items-center">
        <section className="flex-1 bg-[#e8efe5] h-screen">知序</section>
        <section className="flex-1 flex flex-col justify-center h-screen">{children}</section>
      </main>
    </div>
  );
}