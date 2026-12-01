'use client';

import { createContext, useContext } from 'react';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';

import { cn } from '@coreui/utils/cn';
import { tv, type VariantProps } from '@coreui/utils/v2/tv';

const inputVariants = tv({
  slots: {
    root: [
      'group relative flex w-full overflow-hidden bg-bg-white-0 shadow-regular-xs',
      'transition duration-200 ease-out',
      'before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:ring-1 before:ring-inset before:ring-stroke-soft-200 before:transition before:duration-200',
      'hover:bg-bg-weak-50 hover:shadow-none',
      'has-[input:focus]:bg-bg-white-0 has-[input:focus]:shadow-button-important-focus has-[input:focus]:before:ring-stroke-strong-950',
      'data-disabled:bg-bg-weak-50 data-disabled:shadow-none data-disabled:before:ring-transparent',
    ],
    control: [
      'w-full bg-transparent text-paragraph-sm text-text-strong-950 outline-none',
      'placeholder:text-text-sub-600',
      'disabled:text-text-disabled-300 disabled:placeholder:text-text-disabled-300',
    ],
    clear: [
      'relative me-1 inline-flex shrink-0 items-center justify-center self-center rounded-md text-text-sub-600 outline-none',
      'transition duration-200 ease-out hover:bg-bg-soft-200 hover:text-text-strong-950',
      'focus-visible:ring-2 focus-visible:ring-primary-base',
      'data-disabled:hidden data-readonly:hidden',
    ],
  },
  // Heights, radii and padding from v1.
  variants: {
    size: {
      medium: { root: 'rounded-10', control: 'h-10 px-3', clear: 'size-8' },
      small: { root: 'rounded-lg', control: 'h-9 px-2.5', clear: 'size-7' },
      xsmall: { root: 'rounded-lg', control: 'h-8 px-2', clear: 'size-6' },
    },
  },
  defaultVariants: {
    size: 'medium',
  },
});

type InputVariantProps = VariantProps<typeof inputVariants>;

/** Carries the input's `size` from `Root` to `Control` and `Clear`. */
const SizeContext = createContext<InputVariantProps['size']>(undefined);

function Root({
  className,
  size,
  ...props
}: React.ComponentProps<typeof InputGroup> & InputVariantProps) {
  const { root } = inputVariants({ size });

  return (
    <SizeContext.Provider value={size}>
      <InputGroup
        className={(state) => cn(root(), typeof className === 'function' ? className(state) : className)}
        {...props}
      />
    </SizeContext.Provider>
  );
}

function Control({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  const { control } = inputVariants({ size: useContext(SizeContext) });

  return (
    <Input
      className={(state) => cn(control(), typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Clear({
  className,
  children,
  ...props
}: React.ComponentProps<typeof InputClear>) {
  const { clear } = inputVariants({ size: useContext(SizeContext) });

  return (
    <InputClear
      aria-label="Clear"
      className={(state) => cn(clear(), typeof className === 'function' ? className(state) : className)}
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

export { Root, Control, Clear, inputVariants, type InputVariantProps };
export { createInputController } from '@ui-sdk/react/input';
