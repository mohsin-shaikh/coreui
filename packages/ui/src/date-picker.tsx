'use client';

import { createContext, useContext } from 'react';
import { DatePicker, DatePickerClear, DatePickerContent, DatePickerHint, DatePickerInput, DatePickerPreset, DatePickerTrigger } from '@ui-sdk/react/date-picker';
import { RiCalendarLine, RiCloseLine } from '@remixicon/react';

import * as Calendar from './calendar';
import { cn } from '@coreui/utils/cn';

const MonthsContext = createContext(1);

function Root({ className, children, months = 1, ...props }: React.ComponentProps<typeof DatePicker>) {
  return <MonthsContext value={months}><DatePicker months={months} className={(state) => cn('group/date-picker flex min-w-0 flex-col gap-1.5', typeof className === 'function' ? className(state) : className)} {...props}>
    {children ?? ((state) => <>
      <Group><Input aria-label={state.mode === 'range' ? 'Start date' : 'Date'} />{state.mode === 'range' && <Input end aria-label="End date" />}<Trigger /></Group>
      <Hint /><Content />
    </>)}
  </DatePicker></MonthsContext>;
}

function Group({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="date-picker-group" className={cn(
    'relative flex min-h-10 min-w-0 items-center gap-1 rounded-10 bg-bg-white-0 p-1 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200',
    'focus-within:shadow-button-important-focus focus-within:ring-stroke-strong-950 group-data-invalid/date-picker:ring-error-base group-data-disabled/date-picker:bg-bg-weak-50 group-data-disabled/date-picker:shadow-none',
    className,
  )} {...props} />;
}

function Input({ className, ...props }: React.ComponentProps<typeof DatePickerInput>) {
  return <DatePickerInput className={(state) => cn('h-8 w-full min-w-0 flex-1 bg-transparent px-2 text-paragraph-sm text-text-strong-950 outline-none placeholder:text-text-sub-600 data-disabled:text-text-disabled-300', typeof className === 'function' ? className(state) : className)} {...props} />;
}

const iconButton = 'inline-flex size-8 shrink-0 items-center justify-center rounded-md text-text-sub-600 outline-none transition-colors hover:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-primary-base data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 motion-reduce:transition-none';

function Trigger({ className, children, ...props }: React.ComponentProps<typeof DatePickerTrigger>) {
  return <DatePickerTrigger className={(state) => cn(iconButton, typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <RiCalendarLine aria-hidden="true" className="size-5" />}</DatePickerTrigger>;
}

function Clear({ className, children, 'aria-label': label, ...props }: React.ComponentProps<typeof DatePickerClear>) {
  return <DatePickerClear aria-label={label ?? (children == null ? 'Clear date' : undefined)} className={(state) => cn(iconButton, 'data-empty:hidden', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <RiCloseLine aria-hidden="true" className="size-4" />}</DatePickerClear>;
}

function Hint({ className, ...props }: React.ComponentProps<typeof DatePickerHint>) {
  return <DatePickerHint className={(state) => cn('text-paragraph-xs text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Content({ className, children, sideOffset = 8, collisionPadding = 8, ...props }: React.ComponentProps<typeof DatePickerContent>) {
  const months = useContext(MonthsContext);
  const offsets = Array.from({ length: months }, (_, offset) => offset);
  return <DatePickerContent sideOffset={sideOffset} collisionPadding={collisionPadding} className={(state) => cn(
    'z-50 flex w-max max-w-[calc(100vw-2rem)] flex-col gap-4 overflow-auto rounded-16 bg-bg-white-0 p-4 text-text-strong-950 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200 outline-none max-h-(--available-height) origin-(--transform-origin)',
    'transition duration-150 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-full data-[presentation=sheet]:rounded-b-none',
    typeof className === 'function' ? className(state) : className,
  )} {...props}>{children ?? <>
    <Calendar.Header><Calendar.Previous /><Calendar.Heading /><Calendar.Next /></Calendar.Header>
    <div className="flex flex-wrap gap-6">{offsets.map((offset) => <Calendar.Grid key={offset} offset={offset} />)}</div>
  </>}</DatePickerContent>;
}

function Preset({ className, ...props }: React.ComponentProps<typeof DatePickerPreset>) {
  return <DatePickerPreset className={(state) => cn('inline-flex min-h-8 items-center justify-center rounded-lg px-3 text-label-xs text-text-sub-600 outline-none hover:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-primary-base data-selected:bg-primary-alpha-10 data-selected:text-primary-base data-disabled:text-text-disabled-300', typeof className === 'function' ? className(state) : className)} {...props} />;
}

export { Root, Group, Input, Trigger, Clear, Hint, Content, Preset };
export { createDatePickerController } from '@ui-sdk/react/date-picker';
export type { DatePickerValue, DatePickerController, DatePickerMode, DateMatchers } from '@ui-sdk/react/date-picker';
