import { Icon } from '@iconify/react';
import { Button } from '@yumio/ui/components';
import { FieldGroup, FieldLabel, FieldSet } from '@yumio/ui/shadcn/field';
import { Input } from '@yumio/ui/shadcn/input';
import { Separator } from '@yumio/ui/shadcn/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@yumio/ui/shadcn/tabs';
export default async function SignInPage() {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="w-full max-w-md p-8 space-y-4">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">欢迎回来</h1>
          <p className="text-sm text-gray-600">登录后继续整理和探索你的知识</p>
        </div>
        <Tabs defaultValue="sign-in" className="space-y-4">
          <TabsList variant="line" className="w-full border-b">
            <TabsTrigger value="sign-in">登录</TabsTrigger>
            <TabsTrigger value="sign-up">创建账户</TabsTrigger>
          </TabsList>
          <TabsContent value="sign-in" className="space-y-2">
            <div className="flex flex-col gap-2  text-center">
              <Button variant="outline" className="w-full flex gap-4 cursor-pointer py-4!">
                <Icon icon="devicon:google" />
                <p>使用 Google 继续</p>
              </Button>
              <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
                <Separator className="flex-1" />
                <span className="text-nowrap text-[12px]">或使用邮箱登录</span>
                <Separator className="flex-1" />
              </div>
            </div>
            <FieldSet className="space-y-2">
              <FieldGroup className="gap-2">
                <FieldLabel htmlFor="email">邮箱</FieldLabel>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"
                />
              </FieldGroup>
              <FieldGroup className="gap-2">
                <FieldLabel htmlFor="password">密码</FieldLabel>
                <Input
                  type="password"
                  id="password"
                  name="password"
                  required
                  className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"
                />
              </FieldGroup>
              <Button type="submit" className="w-full h-10">
                Login
              </Button>
            </FieldSet>
          </TabsContent>
          <TabsContent value="sign-up" className="space-y-4">
            <div className="flex flex-col gap-4 text-center">
              <Button variant="outline" className="w-full flex gap-4 cursor-pointer py-4!">
                <Icon icon="devicon:google" />
                <p>使用 Google 创建账户</p>
              </Button>
              <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
                <Separator className="flex-1" />
                <span className="text-[12px]">或使用邮箱注册</span>
                <Separator className="flex-1" />
              </div>
            </div>
            <FieldSet className="space-y-2">
              <FieldGroup className="gap-2">
                <FieldLabel htmlFor="name">怎么称呼你</FieldLabel>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"
                />
              </FieldGroup>
              <FieldGroup className="gap-2">
                <FieldLabel htmlFor="email">邮箱</FieldLabel>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"
                />
              </FieldGroup>
              <FieldGroup className="gap-2">
                <FieldLabel htmlFor="password">设置密码</FieldLabel>
                <Input
                  type="password"
                  id="password"
                  name="password"
                  required
                  className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"
                />
              </FieldGroup>
              <Button type="submit" className="w-full h-10">
                Login
              </Button>
            </FieldSet>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}