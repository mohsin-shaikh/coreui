'use client';

import { Button } from '@ui-sdk/react/button';

import { cn } from '@/utils/cn';

function Root({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, 'className'> & {
  className?: string;
}) {
  return (
    <Button
      className={cn(
        'inline-flex h-10 items-center justify-center gap-3 whitespace-nowrap rounded-10 bg-primary-base px-3.5 text-label-sm text-static-white outline-none',
        'transition duration-200 ease-out',
        'hover:bg-primary-darker',
        'focus-visible:shadow-button-primary-focus',
        'disabled:pointer-events-none disabled:bg-bg-weak-50 disabled:text-text-disabled-300',
        'data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300',
        'data-pending:cursor-progress',
        className,
      )}
      {...props}
    />
  );
}

function Icon({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        '-mx-1 flex size-5 shrink-0 items-center justify-center',
        className,
      )}
      {...props}
    />
  );
}

export { Root, Icon };
