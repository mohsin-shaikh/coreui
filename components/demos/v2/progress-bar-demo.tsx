'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as ProgressBar from '@/components/ui/v2/progress-bar';

const examples = [
  { label: 'Validating files', value: 65, color: 'orange' },
  { label: 'Upload paused', value: 30, color: 'red' },
  { label: 'Backup complete', value: 100, color: 'green' },
  { label: 'Connecting to server', value: null, color: 'blue' },
] as const;

export default function ProgressBarDemo() {
  const [value, setValue] = useState(40);

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <ProgressBar.Root value={value}>
        <div className="flex items-center justify-between gap-3">
          <ProgressBar.Label>Uploading files</ProgressBar.Label>
          <ProgressBar.Value />
        </div>
        <ProgressBar.Track>
          <ProgressBar.Indicator />
        </ProgressBar.Track>
      </ProgressBar.Root>
      <div className="flex flex-wrap gap-2">
        <Button.Root
          disabled={value >= 100}
          focusableWhenDisabled
          onClick={() => setValue((current) => Math.min(100, current + 20))}
        >
          Advance upload
        </Button.Root>
        <Button.Root onClick={() => setValue(0)}>Reset upload</Button.Root>
      </div>
      {examples.map(({ label, value, color }) => (
        <ProgressBar.Root key={label} value={value} color={color}>
          <div className="flex items-center justify-between gap-3">
            <ProgressBar.Label>{label}</ProgressBar.Label>
            <ProgressBar.Value />
          </div>
          <ProgressBar.Track>
            <ProgressBar.Indicator />
          </ProgressBar.Track>
        </ProgressBar.Root>
      ))}
    </div>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as ProgressBar from '@/components/ui/v2/progress-bar';

const examples = [
  { label: 'Validating files', value: 65, color: 'orange' },
  { label: 'Upload paused', value: 30, color: 'red' },
  { label: 'Backup complete', value: 100, color: 'green' },
  { label: 'Connecting to server', value: null, color: 'blue' },
] as const;

export function ProgressBarDemo() {
  const [value, setValue] = useState(40);

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <ProgressBar.Root value={value}>
        <div className="flex items-center justify-between gap-3">
          <ProgressBar.Label>Uploading files</ProgressBar.Label>
          <ProgressBar.Value />
        </div>
        <ProgressBar.Track>
          <ProgressBar.Indicator />
        </ProgressBar.Track>
      </ProgressBar.Root>
      <div className="flex flex-wrap gap-2">
        <Button.Root
          disabled={value >= 100}
          focusableWhenDisabled
          onClick={() => setValue((current) => Math.min(100, current + 20))}
        >
          Advance upload
        </Button.Root>
        <Button.Root onClick={() => setValue(0)}>Reset upload</Button.Root>
      </div>
      {examples.map(({ label, value, color }) => (
        <ProgressBar.Root key={label} value={value} color={color}>
          <div className="flex items-center justify-between gap-3">
            <ProgressBar.Label>{label}</ProgressBar.Label>
            <ProgressBar.Value />
          </div>
          <ProgressBar.Track>
            <ProgressBar.Indicator />
          </ProgressBar.Track>
        </ProgressBar.Root>
      ))}
    </div>
  );
}`;
