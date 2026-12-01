'use client';

import {
  Timeline,
  TimelineItem,
  TimelineMarker,
  TimelineConnector,
  TimelineTitle,
  TimelineTime,
  TimelineDescription,
} from '@ui-sdk/react/timeline';

import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof Timeline>) {
  return <Timeline className={(state) => cn(
    'flex w-full min-w-0 flex-col data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:overflow-x-auto',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Item({ className, ...props }: React.ComponentProps<typeof TimelineItem>) {
  return <TimelineItem className={(state) => cn(
    'relative min-h-6 min-w-0 rounded-md ps-9 pb-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-base',
    'last:pb-0 data-last:pb-0 last:[&_[data-slot=timeline-connector]]:hidden data-last:[&_[data-slot=timeline-connector]]:hidden',
    'data-[orientation=horizontal]:min-w-36 data-[orientation=horizontal]:flex-1 data-[orientation=horizontal]:ps-0 data-[orientation=horizontal]:pe-5 data-[orientation=horizontal]:pt-9 data-[orientation=horizontal]:pb-0',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Marker({ className, children, ...props }: React.ComponentProps<typeof TimelineMarker>) {
  return <TimelineMarker className={(state) => cn(
    'absolute start-0 top-0 inline-flex size-6 items-center justify-center rounded-full bg-bg-white-0 text-text-sub-600 ring-1 ring-inset ring-stroke-soft-200',
    'data-complete:bg-primary-base data-complete:text-static-white data-complete:ring-primary-base data-current:text-primary-base data-current:ring-2 data-current:ring-primary-base data-upcoming:bg-bg-weak-50',
    typeof className === 'function' ? className(state) : className,
  )} {...props}>
    {(state) => typeof children === 'function' ? children(state) : children ?? (state.status === 'complete'
      ? <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.5 3.5L15 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      : <span className="size-1.5 rounded-full bg-current" />)}
  </TimelineMarker>;
}

function Connector({ className, ...props }: React.ComponentProps<typeof TimelineConnector>) {
  return <TimelineConnector className={(state) => cn(
    'absolute start-[11.5px] top-6 bottom-0 w-px bg-stroke-soft-200 data-complete:bg-primary-base',
    'data-[orientation=horizontal]:start-6 data-[orientation=horizontal]:end-0 data-[orientation=horizontal]:top-[11.5px] data-[orientation=horizontal]:bottom-auto data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-auto',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Title({ className, ...props }: React.ComponentProps<typeof TimelineTitle>) {
  return <TimelineTitle className={(state) => cn('text-label-sm leading-6 text-text-strong-950 data-upcoming:text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Time({ className, ...props }: React.ComponentProps<typeof TimelineTime>) {
  return <TimelineTime className={(state) => cn('mt-0.5 block text-paragraph-xs text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Description({ className, ...props }: React.ComponentProps<typeof TimelineDescription>) {
  return <TimelineDescription className={(state) => cn('mt-1 text-paragraph-sm text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

export { Root, Item, Marker, Connector, Title, Time, Description };
export { createTimelineController } from '@ui-sdk/react/timeline';
export type { TimelineStatus } from '@ui-sdk/react/timeline';
