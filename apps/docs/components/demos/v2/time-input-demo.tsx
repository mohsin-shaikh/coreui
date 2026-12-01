'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as TimeInput from '@/components/ui/v2/time-input';
import * as Field from '@/components/ui/v2/field';

export default function TimeInputDemo() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  return <div className="flex w-full max-w-sm flex-col gap-8">
    <form className="flex flex-col gap-4" onSubmit={(event) => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get('meeting')));
    }} onReset={() => setSubmitted(null)}>
      <Field.Root>
        <Field.Label>Meeting time</Field.Label>
        <TimeInput.Root name="meeting" locale="en-US" defaultValue="09:30" hourCycle={12} min="09:00" max="17:00" required />
        <Field.Description>Choose a time from 9:00 AM to 5:00 PM.</Field.Description>
        <Field.Error />
      </Field.Root>
      <div className="flex flex-wrap gap-3">
        <Button.Root type="submit">Save meeting</Button.Root>
        <Button.Root type="reset">Reset time</Button.Root>
      </div>
      <p role="status" aria-label="Saved meeting" className="text-paragraph-sm text-text-sub-600">{submitted !== null ? 'Saved: ' + submitted : 'No meeting saved.'}</p>
    </form>
    <Field.Root>
      <Field.Label>Precise time</Field.Label>
      <TimeInput.Root name="precise" locale="en-GB" granularity="second" hourCycle={24} defaultValue="14:30:15" />
      <Field.Description>A 24-hour clock with seconds. Values have no date or time zone attached.</Field.Description>
    </Field.Root>
  </div>;
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as TimeInput from '@/components/ui/v2/time-input';
import * as Field from '@/components/ui/v2/field';

export function TimeInputDemo() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  return <div className="flex w-full max-w-sm flex-col gap-8">
    <form className="flex flex-col gap-4" onSubmit={(event) => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get('meeting')));
    }} onReset={() => setSubmitted(null)}>
      <Field.Root>
        <Field.Label>Meeting time</Field.Label>
        <TimeInput.Root name="meeting" locale="en-US" defaultValue="09:30" hourCycle={12} min="09:00" max="17:00" required />
        <Field.Description>Choose a time from 9:00 AM to 5:00 PM.</Field.Description>
        <Field.Error />
      </Field.Root>
      <div className="flex flex-wrap gap-3">
        <Button.Root type="submit">Save meeting</Button.Root>
        <Button.Root type="reset">Reset time</Button.Root>
      </div>
      <p role="status" aria-label="Saved meeting" className="text-paragraph-sm text-text-sub-600">{submitted !== null ? 'Saved: ' + submitted : 'No meeting saved.'}</p>
    </form>
    <Field.Root>
      <Field.Label>Precise time</Field.Label>
      <TimeInput.Root name="precise" locale="en-GB" granularity="second" hourCycle={24} defaultValue="14:30:15" />
      <Field.Description>A 24-hour clock with seconds. Values have no date or time zone attached.</Field.Description>
    </Field.Root>
  </div>;
}`;
