'use client';

import { Button } from '@yumio/ui/components';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@yumio/ui/shadcn/dialog';
import { Input } from '@yumio/ui/shadcn/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@yumio/ui/shadcn/tabs';
import { Textarea } from '@yumio/ui/shadcn/textarea';

import { useLibrary } from './library-provider';

const labelClass = 'mb-3.5 block font-medium';
const fieldClass = 'mt-1.5 font-normal disabled:bg-sidebar disabled:opacity-100';
const triggerClass = 'flex-none px-0 pb-2 text-sm data-active:font-semibold';

/** 保存接口还不存在：只展示将来的三种添加方式，输入和保存都禁用。 */
export function AddDialog() {
  const { openDialog, setOpenDialog } = useLibrary();

  return (
    <Dialog open={openDialog === 'add'} onOpenChange={(open) => setOpenDialog(open ? 'add' : null)}>
      <DialogContent
        showCloseButton={false}
        className="top-[12vh] block translate-y-0 rounded-3xl px-6 pt-[22px] pb-6 shadow-2xl sm:max-w-[600px]"
      >
        <DialogTitle className="text-lg leading-[1.6] font-bold">添加资料</DialogTitle>
        <DialogDescription id="add-unavailable" className="mb-3">
          添加功能尚未接通，现在还不能填写和保存。
        </DialogDescription>
        <Tabs defaultValue="note" className="gap-[18px]">
          <TabsList variant="line" className="w-full justify-start gap-5 border-b p-0">
            <TabsTrigger value="note" className={triggerClass}>
              写笔记
            </TabsTrigger>
            <TabsTrigger value="link" className={triggerClass}>
              网页链接
            </TabsTrigger>
            <TabsTrigger value="file" className={triggerClass}>
              文件
            </TabsTrigger>
          </TabsList>
          <TabsContent value="note">
            <label className={labelClass}>
              标题
              <Input disabled className={`${fieldClass} h-[42px]`} />
            </label>
            <label className={labelClass}>
              内容
              <Textarea disabled className={`${fieldClass} h-[130px] resize-none`} />
            </label>
          </TabsContent>
          <TabsContent value="link">
            <label className={labelClass}>
              网址
              <Input disabled type="url" placeholder="https://" className={`${fieldClass} h-[42px]`} />
            </label>
          </TabsContent>
          <TabsContent value="file">
            <div className="mb-3.5 rounded-xl border border-dashed border-input px-4 py-[34px] text-center text-muted-foreground">
              <p className="mb-3">将支持 PDF、Markdown 和文本文件</p>
              <Button disabled variant="outline" aria-describedby="add-unavailable">
                选择文件
              </Button>
            </div>
          </TabsContent>
        </Tabs>
        <div className="mt-1.5 flex justify-end gap-2.5">
          <DialogClose asChild>
            <Button variant="outline" className="border-input px-3.5">
              取消
            </Button>
          </DialogClose>
          <Button disabled className="px-3.5" aria-describedby="add-unavailable">
            保存
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}