'use client';

import * as Button from '@/components/ui/v2/button';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function ButtonRetryDemo() {
  return (
    <Button.Root
      variant="error"
      mode="stroke"
      onClick={async () => {
        await wait(1000);
        throw new Error("Couldn't publish");
      }}
    >
      {(state) => (state.error ? 'Try Again' : 'Publish')}
    </Button.Root>
  );
}

export const code = `'use client';

import * as Button from '@/components/ui/v2/button';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function ButtonRetryDemo() {
  return (
    <Button.Root
      variant="error"
      mode="stroke"
      onClick={async () => {
        await wait(1000);
        throw new Error("Couldn't publish");
      }}
    >
      {(state) => (state.error ? 'Try Again' : 'Publish')}
    </Button.Root>
  );
}`;
