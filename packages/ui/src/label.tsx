'use client';

import { Label } from '@ui-sdk/react/label';

import { cn } from '@coreui/utils/cn';

function Root({
  className,
  disabled = false,
  ...props
}: React.ComponentProps<typeof Label> & { disabled?: boolean }) {
  return (
    <Label
      aria-disabled={disabled || undefined}
      className={(state) =>
        cn(
          'group/label inline-flex cursor-pointer items-center gap-1 text-label-sm text-text-strong-950',
          'aria-disabled:cursor-not-allowed aria-disabled:text-text-disabled-300',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Asterisk({
  className,
  children = '*',
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      aria-hidden="true"
      className={cn('text-primary-base group-aria-disabled/label:text-text-disabled-300', className)}
      {...props}
    >
      {children}
    </span>
  );
}

function Sub({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn('text-paragraph-sm text-text-sub-600 group-aria-disabled/label:text-text-disabled-300', className)}
      {...props}
    />
  );
}

export { Root, Asterisk, Sub };
