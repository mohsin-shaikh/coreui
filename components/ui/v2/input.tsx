'use client';

import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';

import { cn } from '@/utils/cn';

function Root({
  className,
  ...props
}: React.ComponentProps<typeof InputGroup>) {
  return (
    <InputGroup
      className={(state) => cn(
        'group relative flex w-full overflow-hidden rounded-10 bg-bg-white-0 shadow-regular-xs',
        'transition duration-200 ease-out',
        'before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:ring-1 before:ring-inset before:ring-stroke-soft-200 before:transition before:duration-200',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'has-[input:focus]:bg-bg-white-0 has-[input:focus]:shadow-button-important-focus has-[input:focus]:before:ring-stroke-strong-950',
        'data-disabled:bg-bg-weak-50 data-disabled:shadow-none data-disabled:before:ring-transparent',
        typeof className === 'function' ? className(state) : className,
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
      className={(state) => cn(
        'h-10 w-full bg-transparent px-3 text-paragraph-sm text-text-strong-950 outline-none',
        'placeholder:text-text-sub-600',
        'disabled:text-text-disabled-300 disabled:placeholder:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Clear({
  className,
  children,
  ...props
}: React.ComponentProps<typeof InputClear>) {
  return (
    <InputClear
      aria-label="Clear"
      className={(state) => cn(
        'relative me-1 inline-flex size-8 shrink-0 items-center justify-center self-center rounded-md text-text-sub-600 outline-none',
        'transition duration-200 ease-out hover:bg-bg-soft-200 hover:text-text-strong-950',
        'focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-disabled:hidden data-readonly:hidden',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children ?? (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}
    </InputClear>
  );
}

export { Root, Control, Clear };
export { createInputController } from '@ui-sdk/react/input';
