'use client';

import * as React from 'react';

import * as Button from '@/components/ui/v2/button';

export default function ButtonDemo() {
  const [pressed, setPressed] = React.useState(0);

  return (
    <div className="flex items-center gap-4">
      <Button.Root onClick={() => setPressed((count) => count + 1)}>
        Button
      </Button.Root>
      <p className="text-paragraph-sm text-text-sub-600" aria-live="polite">
        {pressed === 0 ? 'Ready' : `Pressed ${pressed}`}
      </p>
    </div>
  );
}

export const code = `'use client';

import * as React from 'react';

import * as Button from '@/components/ui/v2/button';

export function ButtonDemo() {
  const [pressed, setPressed] = React.useState(0);

  return (
    <div className="flex items-center gap-4">
      <Button.Root onClick={() => setPressed((count) => count + 1)}>
        Button
      </Button.Root>
      <p className="text-paragraph-sm text-text-sub-600" aria-live="polite">
        {pressed === 0 ? 'Ready' : \`Pressed \${pressed}\`}
      </p>
    </div>
  );
}`;
