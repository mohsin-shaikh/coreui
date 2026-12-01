'use client';

import {
  FileInput,
  FileInputTrigger,
  FileInputDropzone,
  FileInputList,
  FileInputItem,
  FileInputItemRemove,
} from '@ui-sdk/react/file-input';

import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof FileInput>) {
  return <FileInput className={(state) => cn('flex w-full min-w-0 flex-col gap-3', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Trigger({ className, ...props }: React.ComponentProps<typeof FileInputTrigger>) {
  return <FileInputTrigger className={(state) => cn(
    'inline-flex h-9 items-center justify-center rounded-10 bg-primary-base px-3.5 text-label-sm text-static-white outline-none',
    'hover:bg-primary-darker focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0 data-invalid:ring-2 data-invalid:ring-error-base',
    'data-disabled:cursor-not-allowed data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Dropzone({ className, ...props }: React.ComponentProps<typeof FileInputDropzone>) {
  return <FileInputDropzone className={(state) => cn(
    'flex min-w-0 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-stroke-soft-200 bg-bg-white-0 p-6 text-center',
    'transition-colors duration-150 focus-within:border-primary-base data-drag-accept:border-primary-base data-drag-accept:bg-primary-alpha-10 data-drag-reject:border-error-base data-drag-reject:bg-error-lighter',
    'data-disabled:cursor-not-allowed data-disabled:bg-bg-weak-50 motion-reduce:transition-none',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function List({ className, ...props }: React.ComponentProps<typeof FileInputList>) {
  return <FileInputList className={(state) => cn('flex min-w-0 flex-col gap-2 empty:hidden', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Item({ className, ...props }: React.ComponentProps<typeof FileInputItem>) {
  return <FileInputItem className={(state) => cn(
    'flex min-w-0 items-center gap-3 rounded-10 bg-bg-white-0 p-3 text-paragraph-sm text-text-strong-950 ring-1 ring-inset ring-stroke-soft-200 outline-none',
    'focus-visible:ring-2 focus-visible:ring-primary-base data-disabled:text-text-disabled-300',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function ItemRemove({ className, children, ...props }: React.ComponentProps<typeof FileInputItemRemove>) {
  return <FileInputItemRemove className={(state) => cn(
    'ms-auto inline-flex size-7 shrink-0 items-center justify-center rounded-md text-text-sub-600 outline-none hover:bg-bg-weak-50 hover:text-text-strong-950 focus-visible:ring-2 focus-visible:ring-primary-base',
    'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent',
    typeof className === 'function' ? className(state) : className,
  )} {...props}>
    {children ?? <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>}
  </FileInputItemRemove>;
}

export { Root, Trigger, Dropzone, List, Item, ItemRemove };
export { createFileInputController, formatFileSize, relativePath } from '@ui-sdk/react/file-input';
export type { FileRejection, FileLike } from '@ui-sdk/react/file-input';
