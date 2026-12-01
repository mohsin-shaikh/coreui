'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as DatePicker from '@/components/ui/v2/date-picker';
import * as Field from '@/components/ui/v2/field';

export default function DatePickerDemo() {
  const [saved, setSaved] = useState<string | null>(null);
  const [range, setRange] = useState<DatePicker.DatePickerValue>(['2026-12-21', '2026-12-24']);
  return <div className="flex w-full max-w-sm flex-col gap-8">
    <form className="flex flex-col gap-4" onSubmit={(event) => { event.preventDefault(); setSaved(String(new FormData(event.currentTarget).get('due'))); }} onReset={() => setSaved(null)}>
      <Field.Root>
        <Field.Label>Due date</Field.Label>
        <DatePicker.Root name="due" locale="en-US" defaultValue="2026-12-16" defaultMonth="2026-12" min="2026-12-01" max="2027-02-28" unavailable={{ weekday: [0, 6] }} required>
          <DatePicker.Group><DatePicker.Input /><DatePicker.Clear aria-label="Clear due date" /><DatePicker.Trigger aria-label="Choose due date" /></DatePicker.Group>
          <DatePicker.Hint /><DatePicker.Content aria-label="Choose due date" />
        </DatePicker.Root>
        <Field.Description>Choose a weekday from December 2026 through February 2027.</Field.Description>
        <Field.Error />
      </Field.Root>
      <div className="flex flex-wrap gap-3"><Button.Root type="submit">Save due date</Button.Root><Button.Root type="reset">Reset due date</Button.Root></div>
      <p role="status" aria-label="Saved due date" className="text-paragraph-sm text-text-sub-600">{saved !== null ? 'Saved: ' + saved : 'No due date saved.'}</p>
    </form>
    <Field.Set>
      <Field.Legend>Travel dates</Field.Legend>
      <DatePicker.Root aria-label="Travel dates" mode="range" locale="en-GB" months={2} value={range} onValueChange={setRange} defaultMonth="2026-12" min="2026-12-01" max="2027-02-28" minDays={2} maxDays={14}>
        <DatePicker.Group><DatePicker.Input aria-label="Check in" /><span aria-hidden="true" className="text-text-sub-600">–</span><DatePicker.Input end aria-label="Check out" /><DatePicker.Trigger aria-label="Choose travel dates" /></DatePicker.Group>
        <DatePicker.Hint /><DatePicker.Content aria-label="Choose travel dates" />
      </DatePicker.Root>
      <p className="text-paragraph-xs text-text-sub-600">Choose a start and end, spanning 2–14 days including both ends.</p>
      <p role="status" aria-label="Selected travel dates" className="text-paragraph-sm text-text-sub-600">{Array.isArray(range) ? range.join(' → ') : 'No travel dates selected.'}</p>
    </Field.Set>
  </div>;
}

export const code = `'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as DatePicker from '@/components/ui/v2/date-picker';
import * as Field from '@/components/ui/v2/field';

export function DatePickerDemo() {
  const [saved, setSaved] = useState<string | null>(null);
  const [range, setRange] = useState<DatePicker.DatePickerValue>(['2026-12-21', '2026-12-24']);
  return <div className="flex w-full max-w-sm flex-col gap-8">
    <form className="flex flex-col gap-4" onSubmit={(event) => { event.preventDefault(); setSaved(String(new FormData(event.currentTarget).get('due'))); }} onReset={() => setSaved(null)}>
      <Field.Root>
        <Field.Label>Due date</Field.Label>
        <DatePicker.Root name="due" locale="en-US" defaultValue="2026-12-16" defaultMonth="2026-12" min="2026-12-01" max="2027-02-28" unavailable={{ weekday: [0, 6] }} required>
          <DatePicker.Group><DatePicker.Input /><DatePicker.Clear aria-label="Clear due date" /><DatePicker.Trigger aria-label="Choose due date" /></DatePicker.Group>
          <DatePicker.Hint /><DatePicker.Content aria-label="Choose due date" />
        </DatePicker.Root>
        <Field.Description>Choose a weekday from December 2026 through February 2027.</Field.Description>
        <Field.Error />
      </Field.Root>
      <div className="flex flex-wrap gap-3"><Button.Root type="submit">Save due date</Button.Root><Button.Root type="reset">Reset due date</Button.Root></div>
      <p role="status" aria-label="Saved due date" className="text-paragraph-sm text-text-sub-600">{saved !== null ? 'Saved: ' + saved : 'No due date saved.'}</p>
    </form>
    <Field.Set>
      <Field.Legend>Travel dates</Field.Legend>
      <DatePicker.Root aria-label="Travel dates" mode="range" locale="en-GB" months={2} value={range} onValueChange={setRange} defaultMonth="2026-12" min="2026-12-01" max="2027-02-28" minDays={2} maxDays={14}>
        <DatePicker.Group><DatePicker.Input aria-label="Check in" /><span aria-hidden="true" className="text-text-sub-600">–</span><DatePicker.Input end aria-label="Check out" /><DatePicker.Trigger aria-label="Choose travel dates" /></DatePicker.Group>
        <DatePicker.Hint /><DatePicker.Content aria-label="Choose travel dates" />
      </DatePicker.Root>
      <p className="text-paragraph-xs text-text-sub-600">Choose a start and end, spanning 2–14 days including both ends.</p>
      <p role="status" aria-label="Selected travel dates" className="text-paragraph-sm text-text-sub-600">{Array.isArray(range) ? range.join(' → ') : 'No travel dates selected.'}</p>
    </Field.Set>
  </div>;
}`;
