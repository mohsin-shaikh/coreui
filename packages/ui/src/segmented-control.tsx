'use client';

import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from '@ui-sdk/react/segmented-control';

import { cn } from '@coreui/utils/cn';

function Root<T extends string = string>({
  className,
  ...props
}: React.ComponentProps<typeof SegmentedControl<T>>) {
  return (
    <SegmentedControl<T>
      className={(state) =>
        cn(
          'relative isolate grid w-full auto-cols-fr grid-flow-col gap-1 rounded-10 bg-bg-weak-50 p-1',
          'data-[orientation=vertical]:grid-flow-row',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Item({
  className,
  ...props
}: React.ComponentProps<typeof SegmentedControlItem>) {
  return (
    <SegmentedControlItem
      className={(state) =>
        cn(
          'relative flex h-7 items-center justify-center gap-1.5 rounded-md px-2 text-label-sm text-text-soft-400 whitespace-nowrap outline-none',
          'transition-colors duration-200 ease-out motion-reduce:transition-none',
          'hover:text-text-sub-600 data-checked:text-text-strong-950',
          'focus-visible:ring-2 focus-visible:ring-primary-base',
          'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Indicator({
  className,
  ...props
}: React.ComponentProps<typeof SegmentedControlIndicator>) {
  return (
    <SegmentedControlIndicator
      className={(state) =>
        cn(
          'pointer-events-none absolute -z-10 rounded-md bg-bg-white-0 shadow-toggle-switch',
          'top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width)',
          'transition-[top,left,width,height] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]',
          'not-data-visible:invisible data-[activation-direction=none]:transition-none motion-reduce:transition-none',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export { Root, Item, Indicator };
export { createSegmentedControlController } from '@ui-sdk/react/segmented-control';
