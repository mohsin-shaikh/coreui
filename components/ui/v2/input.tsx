'use client';

import { Input, InputGroup } from '@ui-sdk/react/input';

import { cn } from '@/utils/cn';

function Root({
  className,
  ...props
}: React.ComponentProps<typeof InputGroup>) {
  return (
    <InputGroup
      className={cn(
        'group relative flex w-full overflow-hidden rounded-10 bg-bg-white-0 shadow-regular-xs',
        'transition duration-200 ease-out',
        'before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:ring-1 before:ring-inset before:ring-stroke-soft-200 before:transition before:duration-200',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'has-[input:focus]:bg-bg-white-0 has-[input:focus]:shadow-button-important-focus has-[input:focus]:before:ring-stroke-strong-950',
        'data-disabled:bg-bg-weak-50 data-disabled:shadow-none data-disabled:before:ring-transparent',
        className,
      )}
      {...props}
    />
  );
}

function Control({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      className={cn(
        'h-10 w-full bg-transparent px-3 text-paragraph-sm text-text-strong-950 outline-none',
        'placeholder:text-text-sub-600',
        'disabled:text-text-disabled-300 disabled:placeholder:text-text-disabled-300',
        className,
      )}
      {...props}
    />
  );
}

export { Root, Control };
