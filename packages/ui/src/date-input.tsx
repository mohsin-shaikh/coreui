'use client';

import { DateInput, DateInputSegment } from '@ui-sdk/react/date-input';

import { cn } from '@coreui/utils/cn';

function Root({ className, children, ...props }: React.ComponentProps<typeof DateInput>) {
  return <DateInput className={(state) => cn(
    'relative isolate flex min-h-10 w-full min-w-0 flex-wrap items-center gap-0.5 rounded-10 bg-bg-white-0 px-3 py-1 text-text-strong-950 shadow-regular-xs',
    'before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:ring-1 before:ring-inset before:ring-stroke-soft-200',
    'transition duration-200 hover:bg-bg-weak-50 focus-within:bg-bg-white-0 focus-within:shadow-button-important-focus focus-within:before:ring-stroke-strong-950',
    'data-invalid:before:ring-error-base data-invalid:focus-within:before:ring-error-base data-disabled:bg-bg-weak-50 data-disabled:shadow-none data-disabled:before:ring-transparent motion-reduce:transition-none',
    typeof className === 'function' ? className(state) : className,
  )} {...props}>
    {children ?? ((state) => state.segments.map((segment) => <Segment key={segment.key} segment={segment} />))}
  </DateInput>;
}

function Segment({ className, ...props }: React.ComponentProps<typeof DateInputSegment>) {
  return <DateInputSegment className={(state) => cn(
    'h-7 w-[2.5ch] min-w-0 rounded bg-transparent p-0 text-center text-paragraph-sm tabular-nums outline-none placeholder:text-text-sub-600',
    'data-[type=year]:w-[4.5ch] data-[type=dayPeriod]:w-[3.5ch] data-[type=literal]:h-auto data-[type=literal]:w-auto data-[type=literal]:px-0.5 data-[type=literal]:text-text-sub-600',
    'focus:bg-primary-alpha-10 focus:text-primary-base data-disabled:text-text-disabled-300 data-disabled:placeholder:text-text-disabled-300',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

export { Root, Segment };
export { createDateInputController } from '@ui-sdk/react/date-input';
export type { DateInputController, DateInputGranularity, DateInputSegmentData, DateInputSegmentType, DateMatchers, HourCycle } from '@ui-sdk/react/date-input';
