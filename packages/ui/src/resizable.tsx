'use client';

import { Resizable, ResizablePanel, ResizableHandle } from '@ui-sdk/react/resizable';

import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof Resizable>) {
  return <Resizable className={(state) => cn(
    'min-h-0 w-full min-w-0 overflow-hidden rounded-2xl bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Panel({ className, ...props }: React.ComponentProps<typeof ResizablePanel>) {
  return <ResizablePanel className={(state) => cn('relative min-h-0 min-w-0 overflow-auto', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Handle({ className, children, ...props }: React.ComponentProps<typeof ResizableHandle>) {
  return <ResizableHandle className={(state) => cn(
    'group/resizable-handle relative z-10 flex shrink-0 items-center justify-center bg-stroke-soft-200 outline-none',
    'data-[orientation=horizontal]:w-px data-[orientation=vertical]:h-px data-hovering:bg-primary-base data-dragging:bg-primary-base',
    'focus-visible:ring-2 focus-visible:ring-primary-base data-disabled:cursor-default data-disabled:bg-stroke-soft-200',
    typeof className === 'function' ? className(state) : className,
  )} {...props}>
    {children ?? <span aria-hidden="true" className="flex h-6 w-3 shrink-0 items-center justify-center rounded border border-stroke-soft-200 bg-bg-white-0 text-text-sub-600 group-data-[orientation=vertical]/resizable-handle:rotate-90 group-data-disabled/resizable-handle:text-text-disabled-300">
      <svg width="4" height="12" viewBox="0 0 4 12" fill="currentColor" aria-hidden="true"><circle cx="2" cy="2" r="1" /><circle cx="2" cy="6" r="1" /><circle cx="2" cy="10" r="1" /></svg>
    </span>}
  </ResizableHandle>;
}

export { Root, Panel, Handle };
export { createResizableController, resizableStorageKey } from '@ui-sdk/react/resizable';
export type { ResizableStorage } from '@ui-sdk/react/resizable';
