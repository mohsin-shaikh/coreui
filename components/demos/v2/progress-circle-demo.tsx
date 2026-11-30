'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as ProgressCircle from '@/components/ui/v2/progress-circle';

const sizes = ['80', '72', '64', '56', '48', '44'] as const;

export default function ProgressCircleDemo() {
  const [value, setValue] = useState<number | null>(50);

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <ProgressCircle.Root
        aria-label="Uploading files"
        value={value}
        color={value === 100 ? 'green' : 'primary'}
      />
      <div className="flex flex-wrap justify-center gap-2">
        <Button.Root
          disabled={value === null || value >= 100}
          focusableWhenDisabled
          onClick={() => setValue((current) => current === null ? null : Math.min(100, current + 25))}
        >
          Advance upload
        </Button.Root>
        <Button.Root onClick={() => setValue(0)}>Reset upload</Button.Root>
        <Button.Root onClick={() => setValue((current) => current === null ? 50 : null)}>
          Toggle indeterminate
        </Button.Root>
      </div>
      <div className="flex flex-wrap items-end justify-center gap-5">
        {sizes.map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <ProgressCircle.Root size={size} value={60} aria-label={`Upload at ${size} pixels`} />
            <span className="text-paragraph-xs text-text-sub-600">{size}px</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as ProgressCircle from '@/components/ui/v2/progress-circle';

const sizes = ['80', '72', '64', '56', '48', '44'] as const;

export function ProgressCircleDemo() {
  const [value, setValue] = useState<number | null>(50);

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <ProgressCircle.Root
        aria-label="Uploading files"
        value={value}
        color={value === 100 ? 'green' : 'primary'}
      />
      <div className="flex flex-wrap justify-center gap-2">
        <Button.Root
          disabled={value === null || value >= 100}
          focusableWhenDisabled
          onClick={() => setValue((current) => current === null ? null : Math.min(100, current + 25))}
        >
          Advance upload
        </Button.Root>
        <Button.Root onClick={() => setValue(0)}>Reset upload</Button.Root>
        <Button.Root onClick={() => setValue((current) => current === null ? 50 : null)}>
          Toggle indeterminate
        </Button.Root>
      </div>
      <div className="flex flex-wrap items-end justify-center gap-5">
        {sizes.map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <ProgressCircle.Root size={size} value={60} aria-label={\`Upload at \${size} pixels\`} />
            <span className="text-paragraph-xs text-text-sub-600">{size}px</span>
          </div>
        ))}
      </div>
    </div>
  );
}`;
