'use client';

import { useId } from 'react';

import * as Collapsible from '@/components/ui/v2/collapsible';
import * as Textarea from '@/components/ui/v2/textarea';

export default function CollapsibleDemo() {
  const noteId = useId();

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Collapsible.Root aria-label="Project details">
        <Collapsible.Trigger>
          Project details
          <Collapsible.Arrow />
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 px-3.5 pb-3.5 text-paragraph-sm">
            <dt className="text-text-sub-600">Owner</dt>
            <dd className="text-text-strong-950">Sophia Chen</dd>
            <dt className="text-text-sub-600">Status</dt>
            <dd className="text-text-strong-950">In progress</dd>
          </dl>
        </Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root aria-label="Delivery options">
        <Collapsible.Trigger>
          Add a delivery note
          <Collapsible.Arrow />
        </Collapsible.Trigger>
        <Collapsible.Panel keepMounted>
          <div className="flex flex-col gap-2 px-3.5 pb-3.5">
            <label htmlFor={noteId} className="text-label-sm text-text-strong-950">Delivery note</label>
            <Textarea.Root id={noteId} placeholder="Leave it with the front desk…" />
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root aria-label="Advanced settings" disabled>
        <Collapsible.Trigger>
          Advanced settings
          <Collapsible.Arrow />
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <p className="px-3.5 pb-3.5 text-paragraph-sm text-text-sub-600">Not available for this workspace.</p>
        </Collapsible.Panel>
      </Collapsible.Root>
    </div>
  );
}

export const code = `'use client';

import { useId } from 'react';

import * as Collapsible from '@/components/ui/v2/collapsible';
import * as Textarea from '@/components/ui/v2/textarea';

export function CollapsibleDemo() {
  const noteId = useId();

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Collapsible.Root aria-label="Project details">
        <Collapsible.Trigger>
          Project details
          <Collapsible.Arrow />
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 px-3.5 pb-3.5 text-paragraph-sm">
            <dt className="text-text-sub-600">Owner</dt>
            <dd className="text-text-strong-950">Sophia Chen</dd>
            <dt className="text-text-sub-600">Status</dt>
            <dd className="text-text-strong-950">In progress</dd>
          </dl>
        </Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root aria-label="Delivery options">
        <Collapsible.Trigger>
          Add a delivery note
          <Collapsible.Arrow />
        </Collapsible.Trigger>
        <Collapsible.Panel keepMounted>
          <div className="flex flex-col gap-2 px-3.5 pb-3.5">
            <label htmlFor={noteId} className="text-label-sm text-text-strong-950">Delivery note</label>
            <Textarea.Root id={noteId} placeholder="Leave it with the front desk…" />
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root aria-label="Advanced settings" disabled>
        <Collapsible.Trigger>
          Advanced settings
          <Collapsible.Arrow />
        </Collapsible.Trigger>
        <Collapsible.Panel>
          <p className="px-3.5 pb-3.5 text-paragraph-sm text-text-sub-600">Not available for this workspace.</p>
        </Collapsible.Panel>
      </Collapsible.Root>
    </div>
  );
}`;
