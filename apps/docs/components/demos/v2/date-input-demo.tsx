'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as DateInput from '@/components/ui/v2/date-input';
import * as Field from '@/components/ui/v2/field';

export default function DateInputDemo() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  return <div className="flex w-full max-w-sm flex-col gap-8">
    <form className="flex flex-col gap-4" onSubmit={(event) => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get('appointment')));
    }} onReset={() => setSubmitted(null)}>
      <Field.Root>
        <Field.Label>Appointment date</Field.Label>
        <DateInput.Root name="appointment" locale="en-US" defaultValue="2026-12-16" min="2026-12-01" max="2027-02-28" unavailable={{ weekday: [0, 6] }} required />
        <Field.Description>Choose a weekday from December 2026 through February 2027.</Field.Description>
        <Field.Error />
      </Field.Root>
      <div className="flex flex-wrap gap-3">
        <Button.Root type="submit">Save appointment</Button.Root>
        <Button.Root type="reset">Reset date</Button.Root>
      </div>
      <p role="status" aria-label="Saved appointment" className="text-paragraph-sm text-text-sub-600">{submitted !== null ? 'Saved: ' + submitted : 'No appointment saved.'}</p>
    </form>
    <Field.Root>
      <Field.Label>Departure date and time</Field.Label>
      <DateInput.Root name="departure" locale="en-GB" granularity="minute" hourCycle={24} defaultValue="2026-12-18T14:30" />
      <Field.Description>Day, month, year, and a 24-hour local time. No time zone is attached.</Field.Description>
    </Field.Root>
  </div>;
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as DateInput from '@/components/ui/v2/date-input';
import * as Field from '@/components/ui/v2/field';

export function DateInputDemo() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  return <div className="flex w-full max-w-sm flex-col gap-8">
    <form className="flex flex-col gap-4" onSubmit={(event) => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get('appointment')));
    }} onReset={() => setSubmitted(null)}>
      <Field.Root>
        <Field.Label>Appointment date</Field.Label>
        <DateInput.Root name="appointment" locale="en-US" defaultValue="2026-12-16" min="2026-12-01" max="2027-02-28" unavailable={{ weekday: [0, 6] }} required />
        <Field.Description>Choose a weekday from December 2026 through February 2027.</Field.Description>
        <Field.Error />
      </Field.Root>
      <div className="flex flex-wrap gap-3">
        <Button.Root type="submit">Save appointment</Button.Root>
        <Button.Root type="reset">Reset date</Button.Root>
      </div>
      <p role="status" aria-label="Saved appointment" className="text-paragraph-sm text-text-sub-600">{submitted !== null ? 'Saved: ' + submitted : 'No appointment saved.'}</p>
    </form>
    <Field.Root>
      <Field.Label>Departure date and time</Field.Label>
      <DateInput.Root name="departure" locale="en-GB" granularity="minute" hourCycle={24} defaultValue="2026-12-18T14:30" />
      <Field.Description>Day, month, year, and a 24-hour local time. No time zone is attached.</Field.Description>
    </Field.Root>
  </div>;
}`;
