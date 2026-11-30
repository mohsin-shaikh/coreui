'use client';

import { Separator } from '@ui-sdk/react/separator';

import { cn } from '@/utils/cn';

function Root({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      className={(state) =>
        cn(
          'm-0 shrink-0 border-0 bg-stroke-soft-200',
          'data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full',
          'data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export { Root };
