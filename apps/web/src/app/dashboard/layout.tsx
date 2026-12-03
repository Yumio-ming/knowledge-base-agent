import { SidebarProvider, SidebarTrigger } from '@yumio/ui/shadcn/sidebar';
import { PropsWithChildren } from 'react';

import { AppSidebar } from './_components/app-sidebar';

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div>
      <SidebarProvider>
        <AppSidebar />
        <main>
          <SidebarTrigger />
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
}