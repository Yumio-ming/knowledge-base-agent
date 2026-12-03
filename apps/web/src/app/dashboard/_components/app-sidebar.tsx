import { Icon } from '@iconify/react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
} from '@yumio/ui/shadcn/sidebar';

export const AppSidebar = () => {
  return (
    <Sidebar>
      <SidebarHeader className="font-extrabold px-4">Knowledge Base</SidebarHeader>
      <SidebarContent className=" px-4">
        <SidebarGroup className="gap-y-4 ">
          <SidebarMenu asChild>
            <div className="flex items-center gap-3">
              <Icon icon="ci:chat-circle-add" className="size-6" />
              <span className="text-base">新聊天</span>
            </div>
          </SidebarMenu>
          <SidebarMenu asChild>
            <div className="flex items-center gap-3">
              <Icon icon="bi:book" className="size-6" />
              <span className="text-base">资料库</span>
            </div>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>{/* <SidebarGroupLabel asChild>最近</SidebarGroupLabel> */}</SidebarGroup>
      </SidebarContent>
      <SidebarFooter>222</SidebarFooter>
    </Sidebar>
  );
};