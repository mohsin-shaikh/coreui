'use client';

import { useState } from 'react';
import * as Field from '@/components/ui/v2/field';
import * as TriggerMenu from '@/components/ui/v2/trigger-menu';

const people: TriggerMenu.TriggerMenuData = [
  { type: 'group', label: 'Engineering', items: [{ value: 'ada', label: 'Ada Lovelace' }, { value: 'grace', label: 'Grace Hopper' }] },
  { type: 'separator' },
  { type: 'group', label: 'Research', items: [{ value: 'margaret', label: 'Margaret Hamilton' }, { value: 'alan', label: 'Alan Turing', disabled: true }] },
];
const templates = [{ value: 'Please review this draft.', label: 'Request a review', keywords: ['review'] }, { value: 'Here is a summary of our progress:', label: 'Write a summary', keywords: ['summary'] }, { value: 'Next steps for the team:', label: 'Plan next steps', keywords: ['plan'] }];

export default function TriggerMenuDemo() {
  const [last, setLast] = useState<string | null>(null);
  return <div className="flex w-full max-w-lg flex-col gap-4">
    <TriggerMenu.Root triggers={[{ char: '@', type: 'mention', items: people }, { char: '/', type: 'template', items: templates, insert: (item) => item.value + ' ' }]} onSelect={(_, details) => { setLast(details.item.label); }}>
      <Field.Root>
        <Field.Label>Team update</Field.Label>
        <TriggerMenu.Input aria-label="Team update" placeholder="Type @ for people or / for a template…" />
        <Field.Description>Use ↑ and ↓ to browse, Enter or Tab to insert, and Esc to dismiss. Ctrl+Space reopens a dismissed match.</Field.Description>
      </Field.Root>
      <TriggerMenu.Status />
      <TriggerMenu.Content><TriggerMenu.Empty /><TriggerMenu.List /></TriggerMenu.Content>
    </TriggerMenu.Root>
    <p role="status" aria-label="Last inserted suggestion" className="text-paragraph-sm text-text-sub-600">{last ? 'Inserted: ' + last : 'No suggestion inserted yet.'}</p>
  </div>;
}

export const code = `'use client';

import { useState } from 'react';
import * as Field from '@/components/ui/v2/field';
import * as TriggerMenu from '@/components/ui/v2/trigger-menu';

const people: TriggerMenu.TriggerMenuData = [
  { type: 'group', label: 'Engineering', items: [{ value: 'ada', label: 'Ada Lovelace' }, { value: 'grace', label: 'Grace Hopper' }] },
  { type: 'separator' },
  { type: 'group', label: 'Research', items: [{ value: 'margaret', label: 'Margaret Hamilton' }, { value: 'alan', label: 'Alan Turing', disabled: true }] },
];
const templates = [{ value: 'Please review this draft.', label: 'Request a review', keywords: ['review'] }, { value: 'Here is a summary of our progress:', label: 'Write a summary', keywords: ['summary'] }, { value: 'Next steps for the team:', label: 'Plan next steps', keywords: ['plan'] }];

export function TriggerMenuDemo() {
  const [last, setLast] = useState<string | null>(null);
  return <div className="flex w-full max-w-lg flex-col gap-4">
    <TriggerMenu.Root triggers={[{ char: '@', type: 'mention', items: people }, { char: '/', type: 'template', items: templates, insert: (item) => item.value + ' ' }]} onSelect={(_, details) => { setLast(details.item.label); }}>
      <Field.Root>
        <Field.Label>Team update</Field.Label>
        <TriggerMenu.Input aria-label="Team update" placeholder="Type @ for people or / for a template…" />
        <Field.Description>Use ↑ and ↓ to browse, Enter or Tab to insert, and Esc to dismiss. Ctrl+Space reopens a dismissed match.</Field.Description>
      </Field.Root>
      <TriggerMenu.Status />
      <TriggerMenu.Content><TriggerMenu.Empty /><TriggerMenu.List /></TriggerMenu.Content>
    </TriggerMenu.Root>
    <p role="status" aria-label="Last inserted suggestion" className="text-paragraph-sm text-text-sub-600">{last ? 'Inserted: ' + last : 'No suggestion inserted yet.'}</p>
  </div>;
}`;
