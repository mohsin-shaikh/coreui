'use client';

import { useState } from 'react';

import * as Field from '@/components/ui/v2/field';
import * as Textarea from '@/components/ui/v2/textarea';

const max = 200;

export default function TextareaCharacterCounterDemo() {
  const [length, setLength] = useState(0);

  return (
    <Field.Root className="w-full max-w-96">
      <Field.Label>Bio</Field.Label>
      <Textarea.Root maxLength={max} onChange={(event) => setLength(event.currentTarget.value.length)} />
      <Field.Description className="text-end tabular-nums">
        {length}/{max}
      </Field.Description>
    </Field.Root>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Field from '@/components/ui/v2/field';
import * as Textarea from '@/components/ui/v2/textarea';

const max = 200;

export function TextareaCharacterCounterDemo() {
  const [length, setLength] = useState(0);

  return (
    <Field.Root className="w-full max-w-96">
      <Field.Label>Bio</Field.Label>
      <Textarea.Root maxLength={max} onChange={(event) => setLength(event.currentTarget.value.length)} />
      <Field.Description className="text-end tabular-nums">
        {length}/{max}
      </Field.Description>
    </Field.Root>
  );
}`;
