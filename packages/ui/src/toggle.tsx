'use client';

import { Toggle, ToggleGroup, ToggleIcon } from '@ui-sdk/react/toggle';

import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof Toggle>) {
  return (
    <Toggle
      className={(state) => cn(
        'relative inline-flex h-9 min-w-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-bg-white-0 px-2.5 text-label-sm text-text-sub-600 outline-none',
        'ring-1 ring-inset ring-stroke-soft-200 transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:text-text-strong-950',
        'focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-pressed:bg-primary-alpha-10 data-pressed:text-primary-base data-pressed:ring-transparent',
        'data-pressed:focus-visible:ring-primary-base',
        'data-disabled:cursor-not-allowed data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300 data-disabled:ring-transparent',
        'data-disabled:hover:bg-bg-weak-50 data-disabled:hover:text-text-disabled-300',
        'data-disabled:focus-visible:ring-primary-base',
        'data-disabled:data-pressed:bg-bg-weak-50 data-disabled:data-pressed:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Group<T extends string = string>({ className, ...props }: React.ComponentProps<typeof ToggleGroup<T>>) {
  return (
    <ToggleGroup<T>
      className={(state) => cn(
        'flex w-fit max-w-full flex-wrap items-center gap-1.5',
        'data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Icon({ className, ...props }: React.ComponentProps<typeof ToggleIcon>) {
  return (
    <ToggleIcon
      className={(state) => cn(
        'pointer-events-none inline-flex size-5 shrink-0 items-center justify-center [&_svg]:size-full',
        'data-mirror:rtl:-scale-x-100',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

export { Root, Group, Icon };
export { createToggleController, createToggleGroupController } from '@ui-sdk/react/toggle';
