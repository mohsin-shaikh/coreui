'use client';

import { Button } from '@ui-sdk/react/button';
import { tv, type VariantProps } from 'tailwind-variants/lite';

import { cn } from '@/utils/cn';

/**
 * v2 builds variants with `tailwind-variants/lite`, which assembles classes
 * without merging them. Always pass the result through `cn`, the one place
 * conflicts are resolved, with CoreUI's typography scale. Never use tv's own
 * `class` option for overrides: lite would keep both conflicting classes.
 */
const buttonVariants = tv({
  base: [
    'group/button relative inline-flex items-center justify-center whitespace-nowrap text-label-sm outline-none',
    'transition duration-200 ease-out motion-reduce:transition-none',
    // Native `disabled`, and `focusableWhenDisabled`, which sets `data-disabled` instead.
    'disabled:pointer-events-none disabled:bg-bg-weak-50 disabled:text-text-disabled-300 disabled:ring-transparent',
    'data-disabled:cursor-not-allowed data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300 data-disabled:ring-transparent',
    // Pending: swap content marked `data-show="idle"` / `data-show="pending"`.
    'data-pending:cursor-progress',
    '[&:not([data-pending])_[data-show=pending]]:hidden [&[data-pending]_[data-show=idle]]:hidden',
  ],
  variants: {
    variant: {
      primary: '',
      neutral: '',
      error: '',
    },
    mode: {
      filled: '',
      stroke: 'ring-1 ring-inset',
      lighter: 'ring-1 ring-inset',
      ghost: 'ring-1 ring-inset',
    },
    size: {
      medium: 'h-10 gap-3 rounded-10 px-3.5',
      small: 'h-9 gap-3 rounded-lg px-3',
      xsmall: 'h-8 gap-2.5 rounded-lg px-2.5',
      xxsmall: 'h-7 gap-2.5 rounded-lg px-2',
    },
  },
  // The same looks as v1's `buttonVariants`.
  compoundVariants: [
    {
      variant: 'primary',
      mode: 'filled',
      class: 'bg-primary-base text-static-white hover:bg-primary-darker focus-visible:shadow-button-primary-focus',
    },
    {
      variant: 'primary',
      mode: 'stroke',
      class: 'bg-bg-white-0 text-primary-base ring-primary-base hover:bg-primary-alpha-10 hover:ring-transparent focus-visible:shadow-button-primary-focus',
    },
    {
      variant: 'primary',
      mode: 'lighter',
      class: [
        'bg-primary-alpha-10 text-primary-base ring-transparent hover:bg-bg-white-0 hover:ring-primary-base',
        'focus-visible:bg-bg-white-0 focus-visible:shadow-button-primary-focus focus-visible:ring-primary-base',
      ],
    },
    {
      variant: 'primary',
      mode: 'ghost',
      class: [
        'bg-transparent text-primary-base ring-transparent hover:bg-primary-alpha-10',
        'focus-visible:bg-bg-white-0 focus-visible:shadow-button-primary-focus focus-visible:ring-primary-base',
      ],
    },
    {
      variant: 'neutral',
      mode: 'filled',
      class: 'bg-bg-strong-950 text-text-white-0 hover:bg-bg-surface-800 focus-visible:shadow-button-important-focus',
    },
    {
      variant: 'neutral',
      mode: 'stroke',
      class: [
        'bg-bg-white-0 text-text-sub-600 shadow-regular-xs ring-stroke-soft-200',
        'hover:bg-bg-weak-50 hover:text-text-strong-950 hover:shadow-none hover:ring-transparent',
        'focus-visible:text-text-strong-950 focus-visible:shadow-button-important-focus focus-visible:ring-stroke-strong-950',
      ],
    },
    {
      variant: 'neutral',
      mode: 'lighter',
      class: [
        'bg-bg-weak-50 text-text-sub-600 ring-transparent',
        'hover:bg-bg-white-0 hover:text-text-strong-950 hover:shadow-regular-xs hover:ring-stroke-soft-200',
        'focus-visible:bg-bg-white-0 focus-visible:text-text-strong-950 focus-visible:shadow-button-important-focus focus-visible:ring-stroke-strong-950',
      ],
    },
    {
      variant: 'neutral',
      mode: 'ghost',
      class: [
        'bg-transparent text-text-sub-600 ring-transparent hover:bg-bg-weak-50 hover:text-text-strong-950',
        'focus-visible:bg-bg-white-0 focus-visible:text-text-strong-950 focus-visible:shadow-button-important-focus focus-visible:ring-stroke-strong-950',
      ],
    },
    {
      variant: 'error',
      mode: 'filled',
      class: 'bg-error-base text-static-white hover:bg-red-700 focus-visible:shadow-button-error-focus',
    },
    {
      variant: 'error',
      mode: 'stroke',
      class: 'bg-bg-white-0 text-error-base ring-error-base hover:bg-red-alpha-10 hover:ring-transparent focus-visible:shadow-button-error-focus',
    },
    {
      variant: 'error',
      mode: 'lighter',
      class: [
        'bg-red-alpha-10 text-error-base ring-transparent hover:bg-bg-white-0 hover:ring-error-base',
        'focus-visible:bg-bg-white-0 focus-visible:shadow-button-error-focus focus-visible:ring-error-base',
      ],
    },
    {
      variant: 'error',
      mode: 'ghost',
      class: [
        'bg-transparent text-error-base ring-transparent hover:bg-red-alpha-10',
        'focus-visible:bg-bg-white-0 focus-visible:shadow-button-error-focus focus-visible:ring-error-base',
      ],
    },
  ],
  defaultVariants: {
    variant: 'primary',
    mode: 'filled',
    size: 'medium',
  },
});

type ButtonVariantProps = VariantProps<typeof buttonVariants>;
type ButtonVariant = NonNullable<ButtonVariantProps['variant']>;
type ButtonMode = NonNullable<ButtonVariantProps['mode']>;
type ButtonSize = NonNullable<ButtonVariantProps['size']>;

/** Classes for a button look, for elements that can't be a `Button.Root`. */
function buttonClasses(props: ButtonVariantProps = {}) {
  return cn(buttonVariants(props));
}

function Root({
  variant,
  mode,
  size,
  className,
  ...props
}: React.ComponentProps<typeof Button> & ButtonVariantProps) {
  const classes = buttonVariants({ variant, mode, size });

  return (
    <Button
      className={(state) => cn(classes, typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Icon({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      aria-hidden="true"
      className={cn('-mx-1 flex size-5 shrink-0 items-center justify-center', className)}
      {...props}
    />
  );
}

export {
  Root,
  Icon,
  buttonVariants,
  buttonClasses,
  type ButtonVariantProps,
  type ButtonVariant,
  type ButtonMode,
  type ButtonSize,
};
