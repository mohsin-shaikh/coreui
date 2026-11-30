'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Rating from '@/components/ui/v2/rating';

export default function RatingDemo() {
  const [value, setValue] = useState<number | null>(3.5);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6">
      <div className="flex flex-col items-center gap-2">
        <p className="text-label-sm text-text-strong-950">Rate your experience</p>
        <Rating.Root
          aria-label="Experience rating"
          name="experience"
          value={value}
          onValueChange={setValue}
          step={0.5}
          deselectable
        />
        <output aria-label="Selected rating" className="text-paragraph-sm text-text-sub-600">
          {value === null ? 'Not rated' : `${value} / 5`}
        </output>
        <Button.Root
          disabled={value === null}
          focusableWhenDisabled
          onClick={() => setValue(null)}
        >
          Clear rating
        </Button.Root>
      </div>
      <div className="flex flex-col items-center gap-2">
        <p className="text-label-sm text-text-strong-950">Average rating</p>
        <Rating.Root
          value={4.2}
          readOnly
          getValueLabel={(value, max) => `Average rating ${value} out of ${max}`}
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <p className="text-label-sm text-text-strong-950">Disabled</p>
        <Rating.Root aria-label="Disabled rating" defaultValue={2} disabled />
      </div>
    </div>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Rating from '@/components/ui/v2/rating';

export function RatingDemo() {
  const [value, setValue] = useState<number | null>(3.5);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6">
      <div className="flex flex-col items-center gap-2">
        <p className="text-label-sm text-text-strong-950">Rate your experience</p>
        <Rating.Root
          aria-label="Experience rating"
          name="experience"
          value={value}
          onValueChange={setValue}
          step={0.5}
          deselectable
        />
        <output aria-label="Selected rating" className="text-paragraph-sm text-text-sub-600">
          {value === null ? 'Not rated' : \`\${value} / 5\`}
        </output>
        <Button.Root
          disabled={value === null}
          focusableWhenDisabled
          onClick={() => setValue(null)}
        >
          Clear rating
        </Button.Root>
      </div>
      <div className="flex flex-col items-center gap-2">
        <p className="text-label-sm text-text-strong-950">Average rating</p>
        <Rating.Root
          value={4.2}
          readOnly
          getValueLabel={(value, max) => \`Average rating \${value} out of \${max}\`}
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <p className="text-label-sm text-text-strong-950">Disabled</p>
        <Rating.Root aria-label="Disabled rating" defaultValue={2} disabled />
      </div>
    </div>
  );
}`;
