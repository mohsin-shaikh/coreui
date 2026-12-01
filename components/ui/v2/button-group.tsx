'use client';

import { Toggle, ToggleGroup, ToggleIcon } from '@ui-sdk/react/toggle';

import { cn } from '@/utils/cn';

function Root({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroup>) {
  return (
    <ToggleGroup className={cn('flex -space-x-[1.5px]', className)} {...props} />
  );
}

function Item({
  className,
  ...props
}: React.ComponentProps<typeof Toggle>) {
  return (
    <Toggle
      className={cn(
        'relative flex h-9 items-center justify-center gap-4 border border-stroke-soft-200 bg-bg-white-0 px-4 text-label-sm text-text-sub-600 whitespace-nowrap outline-none',
        'transition duration-200 ease-out',
        'first:rounded-l-lg last:rounded-r-lg',
        'hover:bg-bg-weak-50',
        'focus-visible:z-10 focus-visible:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-pressed:z-10 data-pressed:bg-bg-weak-50 data-pressed:text-text-strong-950',
        'data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300',
        className,
      )}
      {...props}
    />
  );
}

function Icon({
  className,
  ...props
}: React.ComponentProps<typeof ToggleIcon>) {
  return (
    <ToggleIcon
      className={cn('-mx-2 size-5 shrink-0 [&_svg]:size-5', className)}
      {...props}
    />
  );
}

export { Root, Item, Icon };
