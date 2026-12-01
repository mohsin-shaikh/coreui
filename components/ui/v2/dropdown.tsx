'use client';

import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from '@ui-sdk/react/menu';

import { cn } from '@/utils/cn';

function Root(props: React.ComponentProps<typeof Menu>) {
  return <Menu {...props} />;
}

function Trigger({
  className,
  ...props
}: React.ComponentProps<typeof MenuTrigger>) {
  return (
    <MenuTrigger
      className={cn(
        'inline-flex h-10 items-center justify-center rounded-10 bg-bg-white-0 px-3.5 text-label-sm text-text-strong-950 shadow-regular-xs outline-none',
        'ring-1 ring-inset ring-stroke-soft-200',
        'transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
        'data-open:bg-bg-weak-50 data-open:shadow-none',
        className,
      )}
      {...props}
    />
  );
}

function Content({
  className,
  children,
  sideOffset = 8,
  ...props
}: Omit<React.ComponentProps<typeof MenuContent>, 'children'> & {
  children?: React.ReactNode;
}) {
  return (
    <MenuContent
      sideOffset={sideOffset}
      className={cn(
        'z-50 flex w-56 flex-col gap-1 overflow-hidden rounded-2xl bg-bg-white-0 p-2 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200',
        'origin-(--transform-origin)',
        'transition duration-150 ease-out',
        'data-starting-style:scale-95 data-starting-style:opacity-0',
        'data-ending-style:scale-95 data-ending-style:opacity-0',
        className,
      )}
      {...props}
    >
      {children}
    </MenuContent>
  );
}

function Item({
  className,
  ...props
}: Omit<React.ComponentProps<typeof MenuItem>, 'children'> & {
  children?: React.ReactNode;
}) {
  return (
    <MenuItem
      className={cn(
        'flex cursor-pointer items-center gap-2 rounded-lg p-2 text-paragraph-sm text-text-strong-950 outline-none',
        'transition duration-200 ease-out',
        'data-highlighted:bg-bg-weak-50',
        'data-disabled:text-text-disabled-300',
        className,
      )}
      {...props}
    />
  );
}

export { Root, Trigger, Content, Item };
