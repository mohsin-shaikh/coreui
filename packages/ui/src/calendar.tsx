'use client';

import {
  Calendar, CalendarDay, CalendarGrid, CalendarHeading, CalendarMonthSelect,
  CalendarNext, CalendarPrevious, CalendarWeekday, CalendarWeekdays, CalendarWeeks,
  CalendarYearSelect,
} from '@ui-sdk/react/calendar';
import { RiArrowLeftSLine, RiArrowRightSLine } from '@remixicon/react';

import { cn } from '@coreui/utils/cn';

function Root({ className, children, months = 1, ...props }: React.ComponentProps<typeof Calendar>) {
  const offsets = Array.from({ length: months }, (_, offset) => offset);
  return <Calendar months={months} className={(state) => cn(
    'group/calendar inline-flex max-w-full flex-col gap-4 rounded-16 bg-bg-white-0 p-4 text-text-strong-950 ring-1 ring-inset ring-stroke-soft-200',
    typeof className === 'function' ? className(state) : className,
  )} {...props}>
    {children ?? <>
      <Header><Previous /><Heading /><Next /></Header>
      <div className="flex flex-wrap gap-6">{offsets.map((offset) => <Grid key={offset} offset={offset} />)}</div>
    </>}
  </Calendar>;
}

function Header({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('flex items-center gap-2', className)} {...props} />;
}

function Heading({ className, ...props }: React.ComponentProps<typeof CalendarHeading>) {
  return <CalendarHeading className={(state) => cn('min-w-0 flex-1 text-center text-label-sm', typeof className === 'function' ? className(state) : className)} {...props} />;
}

const navigationClasses = 'inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-text-sub-600 outline-none transition-colors hover:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-primary-base data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent motion-reduce:transition-none';

function Previous({ className, children, ...props }: React.ComponentProps<typeof CalendarPrevious>) {
  return <CalendarPrevious className={(state) => cn(navigationClasses, typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <RiArrowLeftSLine aria-hidden="true" className="size-5 rtl:rotate-180" />}</CalendarPrevious>;
}

function Next({ className, children, ...props }: React.ComponentProps<typeof CalendarNext>) {
  return <CalendarNext className={(state) => cn(navigationClasses, typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <RiArrowRightSLine aria-hidden="true" className="size-5 rtl:rotate-180" />}</CalendarNext>;
}

const selectClasses = 'h-8 min-w-0 rounded-lg bg-bg-white-0 px-2 text-label-sm text-text-strong-950 ring-1 ring-inset ring-stroke-soft-200 outline-none focus-visible:ring-2 focus-visible:ring-primary-base data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300';

function MonthSelect({ className, ...props }: React.ComponentProps<typeof CalendarMonthSelect>) {
  return <CalendarMonthSelect className={(state) => cn(selectClasses, typeof className === 'function' ? className(state) : className)} {...props} />;
}

function YearSelect({ className, ...props }: React.ComponentProps<typeof CalendarYearSelect>) {
  return <CalendarYearSelect className={(state) => cn(selectClasses, typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Grid({ className, children, ...props }: React.ComponentProps<typeof CalendarGrid>) {
  return <CalendarGrid className={(state) => cn('w-70 max-w-full table-fixed border-separate border-spacing-0', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <><Weekdays /><Weeks /></>}</CalendarGrid>;
}

function Weekdays({ children, ...props }: React.ComponentProps<typeof CalendarWeekdays>) {
  return <CalendarWeekdays {...props}>{children ?? ((index) => <Weekday index={index} />)}</CalendarWeekdays>;
}

function Weekday({ className, ...props }: React.ComponentProps<typeof CalendarWeekday>) {
  return <CalendarWeekday className={(state) => cn('h-9 p-0 text-center text-label-xs font-medium text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Weeks({ children, ...props }: React.ComponentProps<typeof CalendarWeeks>) {
  return <CalendarWeeks {...props}>{children ?? ((cell) => <Day value={cell.date} />)}</CalendarWeeks>;
}

function Day({ className, ...props }: React.ComponentProps<typeof CalendarDay>) {
  return <CalendarDay className={(state) => cn(
    'size-10 cursor-pointer rounded-lg p-0 text-center align-middle text-paragraph-sm outline-none transition-colors focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-base motion-reduce:transition-none',
    '[&:not([data-disabled],[data-selected],[data-preview])]:hover:bg-bg-weak-50 data-outside:text-text-sub-600 data-today:font-semibold data-today:underline data-today:underline-offset-4',
    'data-selected:[&:not([data-range-middle])]:bg-primary-base data-selected:[&:not([data-range-middle])]:text-static-white data-range-middle:rounded-none data-range-middle:bg-primary-alpha-10 data-range-middle:text-primary-base',
    'data-preview:not-data-selected:bg-bg-weak-50 data-range-start:not-data-range-end:rounded-e-none data-range-end:not-data-range-start:rounded-s-none',
    'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-unavailable:line-through group-data-readonly/calendar:cursor-default',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

export { Root, Header, Heading, Previous, Next, MonthSelect, YearSelect, Grid, Weekdays, Weekday, Weeks, Day };
export { createCalendarController } from '@ui-sdk/react/calendar';
export type { CalendarValue, CalendarMode, CalendarController, DateMatcher, DateMatchers } from '@ui-sdk/react/calendar';
