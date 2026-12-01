'use client';

import { useId } from 'react';

import * as Resizable from '@/components/ui/v2/resizable';

export default function ResizableDemo() {
  const id = useId();

  return <div className="flex w-full min-w-0 max-w-2xl flex-col gap-4">
    <p className="text-paragraph-sm text-text-sub-600">Drag the handles or focus them and use the arrow keys. Enter collapses or restores Files.</p>
    <Resizable.Root aria-label="Code workspace" className="h-80" step={5} largeStep={10}>
      <Resizable.Panel id={id + '-files'} defaultSize={30} minSize={20} maxSize={60} collapsible>
        <div className="space-y-3 p-4">
          <p className="text-label-md text-text-strong-950">Files</p>
          <ul className="space-y-2 text-paragraph-sm text-text-sub-600"><li>page.tsx</li><li>layout.tsx</li><li>globals.css</li></ul>
        </div>
      </Resizable.Panel>
      <Resizable.Handle aria-label="Resize files pane" />
      <Resizable.Panel id={id + '-workspace'} defaultSize={70} minSize={40}>
        <Resizable.Root aria-label="Editor panes" orientation="vertical" className="h-full rounded-none ring-0" step={5} largeStep={10}>
          <Resizable.Panel id={id + '-editor'} defaultSize={65} minSize={30}>
            <div className="space-y-3 p-4"><p className="text-label-md text-text-strong-950">Editor</p><p className="text-paragraph-sm text-text-sub-600">Build something with CoreUI.</p></div>
          </Resizable.Panel>
          <Resizable.Handle aria-label="Resize editor pane" />
          <Resizable.Panel id={id + '-terminal'} defaultSize={35} minSize={20}>
            <div className="space-y-3 p-4"><p className="text-label-md text-text-strong-950">Terminal</p><p className="text-paragraph-sm text-text-sub-600">Ready for your next command.</p></div>
          </Resizable.Panel>
        </Resizable.Root>
      </Resizable.Panel>
    </Resizable.Root>
  </div>;
}

export const code = `'use client';

import { useId } from 'react';

import * as Resizable from '@/components/ui/v2/resizable';

export function ResizableDemo() {
  const id = useId();

  return <div className="flex w-full min-w-0 max-w-2xl flex-col gap-4">
    <p className="text-paragraph-sm text-text-sub-600">Drag the handles or focus them and use the arrow keys. Enter collapses or restores Files.</p>
    <Resizable.Root aria-label="Code workspace" className="h-80" step={5} largeStep={10}>
      <Resizable.Panel id={id + '-files'} defaultSize={30} minSize={20} maxSize={60} collapsible>
        <div className="space-y-3 p-4">
          <p className="text-label-md text-text-strong-950">Files</p>
          <ul className="space-y-2 text-paragraph-sm text-text-sub-600"><li>page.tsx</li><li>layout.tsx</li><li>globals.css</li></ul>
        </div>
      </Resizable.Panel>
      <Resizable.Handle aria-label="Resize files pane" />
      <Resizable.Panel id={id + '-workspace'} defaultSize={70} minSize={40}>
        <Resizable.Root aria-label="Editor panes" orientation="vertical" className="h-full rounded-none ring-0" step={5} largeStep={10}>
          <Resizable.Panel id={id + '-editor'} defaultSize={65} minSize={30}>
            <div className="space-y-3 p-4"><p className="text-label-md text-text-strong-950">Editor</p><p className="text-paragraph-sm text-text-sub-600">Build something with CoreUI.</p></div>
          </Resizable.Panel>
          <Resizable.Handle aria-label="Resize editor pane" />
          <Resizable.Panel id={id + '-terminal'} defaultSize={35} minSize={20}>
            <div className="space-y-3 p-4"><p className="text-label-md text-text-strong-950">Terminal</p><p className="text-paragraph-sm text-text-sub-600">Ready for your next command.</p></div>
          </Resizable.Panel>
        </Resizable.Root>
      </Resizable.Panel>
    </Resizable.Root>
  </div>;
}`;
