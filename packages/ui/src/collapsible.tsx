'use client';

import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@ui-sdk/react/collapsible';

import { cn } from '@coreui/utils/cn';

function Root({
  className,
  ...props
}: React.ComponentProps<typeof Collapsible>) {
  return (
    <Collapsible
      className={(state) =>
        cn(
          'w-full rounded-10 bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Trigger({
  className,
  ...props
}: React.ComponentProps<typeof CollapsibleTrigger>) {
  return (
    <CollapsibleTrigger
      className={(state) =>
        cn(
          'group/collapsible-trigger flex w-full items-center justify-between gap-3 rounded-10 p-3.5 text-start text-label-sm text-text-strong-950 outline-none',
          'transition-colors duration-200 ease-out hover:bg-bg-weak-50 motion-reduce:transition-none',
          'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-base',
          'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Panel({
  className,
  ...props
}: React.ComponentProps<typeof CollapsiblePanel>) {
  return (
    <CollapsiblePanel
      className={(state) =>
        cn(
          'h-(--collapsible-panel-height) overflow-hidden',
          'transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Arrow({ className, ...props }: React.ComponentProps<'svg'>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn(
        'size-5 shrink-0 text-text-sub-600 transition-transform duration-200 ease-out',
        'group-data-open/collapsible-trigger:rotate-180 group-data-disabled/collapsible-trigger:text-text-disabled-300 motion-reduce:transition-none',
        className,
      )}
      {...props}
    >
      <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export { Root, Trigger, Panel, Arrow };
export { createCollapsibleController } from '@ui-sdk/react/collapsible';
