'use client';

import { RiLoader4Line, RiSave3Line } from '@remixicon/react';

import * as Button from '@/components/ui/v2/button';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function ButtonPendingDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button.Root onClick={() => wait(1500)} pendingAnnouncement="Saving">
        <Button.Icon data-show="idle">
          <RiSave3Line />
        </Button.Icon>
        <Button.Icon data-show="pending">
          <RiLoader4Line className="animate-spin motion-reduce:animate-none" />
        </Button.Icon>
        Save
      </Button.Root>
      <Button.Root
        variant="error"
        mode="stroke"
        onClick={async () => {
          await wait(1000);
          throw new Error("Couldn't publish");
        }}
      >
        {(state) => (state.error ? 'Try again' : 'Publish')}
      </Button.Root>
    </div>
  );
}

export const code = `'use client';

import { RiLoader4Line, RiSave3Line } from '@remixicon/react';

import * as Button from '@/components/ui/v2/button';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function ButtonPendingDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button.Root onClick={() => wait(1500)} pendingAnnouncement="Saving">
        <Button.Icon data-show="idle">
          <RiSave3Line />
        </Button.Icon>
        <Button.Icon data-show="pending">
          <RiLoader4Line className="animate-spin motion-reduce:animate-none" />
        </Button.Icon>
        Save
      </Button.Root>
      <Button.Root
        variant="error"
        mode="stroke"
        onClick={async () => {
          await wait(1000);
          throw new Error("Couldn't publish");
        }}
      >
        {(state) => (state.error ? 'Try again' : 'Publish')}
      </Button.Root>
    </div>
  );
}`;
