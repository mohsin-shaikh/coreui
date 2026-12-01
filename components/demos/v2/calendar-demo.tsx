'use client';

import { useId, useState } from 'react';

import * as Calendar from '@/components/ui/v2/calendar';

export default function CalendarDemo() {
  const id = useId();
  const [date, setDate] = useState<Calendar.CalendarValue>('2026-12-16');
  const [range, setRange] = useState<Calendar.CalendarValue>(['2026-12-21', '2026-12-24']);

  return <div className="flex w-full flex-wrap justify-center gap-8">
    <section className="flex max-w-full flex-col gap-3" aria-labelledby={id + '-appointment'}>
      <h3 id={id + '-appointment'} className="text-label-sm text-text-strong-950">Appointment date</h3>
      <Calendar.Root aria-label="Appointment date" locale="en-US" weekStartsOn={1} fixedWeeks value={date} onValueChange={setDate} defaultMonth="2026-12" min="2026-12-01" max="2027-02-28" unavailable={{ weekday: [0, 6] }} />
      <p role="status" aria-label="Selected appointment" className="text-paragraph-sm text-text-sub-600">Selected: {typeof date === 'string' ? date : 'None'}</p>
      <p className="max-w-78 text-paragraph-xs text-text-sub-600">Choose a weekday between December 2026 and February 2027. Weekends are unavailable.</p>
    </section>
    <section className="flex max-w-full flex-col gap-3" aria-labelledby={id + '-trip'}>
      <h3 id={id + '-trip'} className="text-label-sm text-text-strong-950">Trip dates</h3>
      <Calendar.Root aria-label="Trip dates" locale="en-US" weekStartsOn={1} fixedWeeks mode="range" value={range} onValueChange={setRange} defaultMonth="2026-12" min="2026-12-01" max="2027-02-28" minDays={2} maxDays={7} />
      <p role="status" aria-label="Selected trip" className="text-paragraph-sm text-text-sub-600">{Array.isArray(range) ? range.join(' → ') : 'Choose a start and end date.'}</p>
      <p className="max-w-78 text-paragraph-xs text-text-sub-600">Choose 2–7 days, counting both ends. Use arrow keys to move, Enter or Space to choose, and Escape to cancel an unfinished range.</p>
    </section>
  </div>;
}

export const code = `'use client';

import { useId, useState } from 'react';

import * as Calendar from '@/components/ui/v2/calendar';

export function CalendarDemo() {
  const id = useId();
  const [date, setDate] = useState<Calendar.CalendarValue>('2026-12-16');
  const [range, setRange] = useState<Calendar.CalendarValue>(['2026-12-21', '2026-12-24']);

  return <div className="flex w-full flex-wrap justify-center gap-8">
    <section className="flex max-w-full flex-col gap-3" aria-labelledby={id + '-appointment'}>
      <h3 id={id + '-appointment'} className="text-label-sm text-text-strong-950">Appointment date</h3>
      <Calendar.Root aria-label="Appointment date" locale="en-US" weekStartsOn={1} fixedWeeks value={date} onValueChange={setDate} defaultMonth="2026-12" min="2026-12-01" max="2027-02-28" unavailable={{ weekday: [0, 6] }} />
      <p role="status" aria-label="Selected appointment" className="text-paragraph-sm text-text-sub-600">Selected: {typeof date === 'string' ? date : 'None'}</p>
      <p className="max-w-78 text-paragraph-xs text-text-sub-600">Choose a weekday between December 2026 and February 2027. Weekends are unavailable.</p>
    </section>
    <section className="flex max-w-full flex-col gap-3" aria-labelledby={id + '-trip'}>
      <h3 id={id + '-trip'} className="text-label-sm text-text-strong-950">Trip dates</h3>
      <Calendar.Root aria-label="Trip dates" locale="en-US" weekStartsOn={1} fixedWeeks mode="range" value={range} onValueChange={setRange} defaultMonth="2026-12" min="2026-12-01" max="2027-02-28" minDays={2} maxDays={7} />
      <p role="status" aria-label="Selected trip" className="text-paragraph-sm text-text-sub-600">{Array.isArray(range) ? range.join(' → ') : 'Choose a start and end date.'}</p>
      <p className="max-w-78 text-paragraph-xs text-text-sub-600">Choose 2–7 days, counting both ends. Use arrow keys to move, Enter or Space to choose, and Escape to cancel an unfinished range.</p>
    </section>
  </div>;
}`;
