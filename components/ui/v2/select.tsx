'use client';

import { RiArrowDownSLine, RiCheckLine } from '@remixicon/react';
import {
  Select as SelectRoot,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  type SelectProps,
} from '@ui-sdk/react/select';

import { cn } from '@/utils/cn';

function Root({
  className,
  children,
  ...props
}: SelectProps & { className?: string }) {
  return (
    <div className={cn('w-full', className)}>
      <SelectRoot {...props}>{children}</SelectRoot>
    </div>
  );
}

function Label({
  className,
  ...props
}: React.ComponentProps<typeof SelectLabel>) {
  return (
    <SelectLabel
      className={cn('mb-1.5 block text-label-sm text-text-strong-950', className)}
      {...props}
    />
  );
}

function Trigger({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof SelectTrigger>, 'children'> & {
  children?: React.ReactNode;
}) {
  return (
    <SelectTrigger
      className={cn(
        'group/trigger flex h-10 w-full min-w-0 items-center gap-2 rounded-10 bg-bg-white-0 pr-2.5 pl-3 text-left text-paragraph-sm text-text-strong-950 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200 outline-none',
        'transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:ring-transparent',
        'focus-visible:shadow-button-important-focus focus-visible:ring-stroke-strong-950',
        'data-disabled:pointer-events-none data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300 data-disabled:shadow-none data-disabled:ring-transparent',
        className,
      )}
      {...props}
    >
      {children}
      <RiArrowDownSLine
        aria-hidden
        className="ml-auto size-5 shrink-0 text-text-sub-600 transition duration-200 ease-out group-data-open/trigger:rotate-180 group-data-placeholder/trigger:text-text-soft-400 group-data-disabled/trigger:text-text-disabled-300"
      />
    </SelectTrigger>
  );
}

function Value({
  className,
  ...props
}: React.ComponentProps<typeof SelectValue>) {
  return (
    <SelectValue
      className={cn(
        'min-w-0 flex-1 truncate data-placeholder:text-text-sub-600',
        className,
      )}
      {...props}
    />
  );
}

function Content({
  className,
  sideOffset = 8,
  collisionPadding = 8,
  ...props
}: React.ComponentProps<typeof SelectContent>) {
  return (
    <SelectContent
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={cn(
        'z-50 w-(--anchor-width) origin-[var(--transform-origin)] overflow-auto rounded-2xl bg-bg-white-0 p-2 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200',
        'max-h-[min(15rem,var(--available-height,15rem))]',
        'transition duration-200 ease-out',
        'data-starting-style:scale-95 data-starting-style:opacity-0',
        'data-ending-style:scale-95 data-ending-style:opacity-0',
        className,
      )}
      {...props}
    />
  );
}

function Item({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof SelectItem>, 'children'> & {
  children?: React.ReactNode;
}) {
  return (
    <SelectItem
      className={cn(
        'relative flex cursor-pointer items-center gap-2 rounded-lg p-2 pr-9 text-paragraph-sm text-text-strong-950 outline-none',
        'data-highlighted:bg-bg-weak-50',
        'data-disabled:pointer-events-none data-disabled:text-text-disabled-300',
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <SelectItemIndicator className="absolute top-1/2 right-2 -translate-y-1/2 text-text-sub-600">
        <RiCheckLine aria-hidden className="size-5" />
      </SelectItemIndicator>
    </SelectItem>
  );
}

export { Root, Label, Trigger, Value, Content, Item };
