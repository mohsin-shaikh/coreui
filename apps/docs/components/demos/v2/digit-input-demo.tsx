'use client';

import { useId } from 'react';

import * as DigitInput from '@/components/ui/v2/digit-input';

export default function DigitInputDemo() {
  const id = useId();

  return (
    <div className="flex w-full max-w-96 flex-col gap-2">
      <label htmlFor={id} className="text-label-sm text-text-strong-950">
        Verification code
      </label>
      <DigitInput.Root
        id={id}
        name="code"
        maxLength={4}
        required
        aria-describedby={`${id}-hint`}
      >
        <DigitInput.Group>
          <DigitInput.Slot index={0} />
          <DigitInput.Slot index={1} />
          <DigitInput.Slot index={2} />
          <DigitInput.Slot index={3} />
        </DigitInput.Group>
      </DigitInput.Root>
      <p id={`${id}-hint`} className="text-paragraph-xs text-text-sub-600">
        Enter or paste a four-digit code to try it.
      </p>
    </div>
  );
}

export const code = `'use client';

import { useId } from 'react';

import * as DigitInput from '@/components/ui/v2/digit-input';

export function DigitInputDemo() {
  const id = useId();

  return (
    <div className="flex w-full max-w-96 flex-col gap-2">
      <label htmlFor={id} className="text-label-sm text-text-strong-950">
        Verification code
      </label>
      <DigitInput.Root
        id={id}
        name="code"
        maxLength={4}
        required
        aria-describedby={\`\${id}-hint\`}
      >
        <DigitInput.Group>
          <DigitInput.Slot index={0} />
          <DigitInput.Slot index={1} />
          <DigitInput.Slot index={2} />
          <DigitInput.Slot index={3} />
        </DigitInput.Group>
      </DigitInput.Root>
      <p id={\`\${id}-hint\`} className="text-paragraph-xs text-text-sub-600">
        Enter or paste a four-digit code to try it.
      </p>
    </div>
  );
}`;
