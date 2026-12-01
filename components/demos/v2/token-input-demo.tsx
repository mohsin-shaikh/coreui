'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as TokenInput from '@/components/ui/v2/token-input';
import * as TriggerMenu from '@/components/ui/v2/trigger-menu';

const draft: TokenInput.TokenInputValue = ['Review ', { id: 'launch-file', type: 'file', value: 'launch-checklist.md', label: 'launch-checklist.md' }, ' with ', { id: 'ada-mention', type: 'mention', value: 'ada', label: 'Ada Lovelace' }, '.'];
const people = [{ value: 'ada', label: 'Ada Lovelace' }, { value: 'grace', label: 'Grace Hopper' }, { value: 'margaret', label: 'Margaret Hamilton' }];

export default function TokenInputDemo() {
  const [value, setValue] = useState<TokenInput.TokenInputValue>(draft);
  const [preview, setPreview] = useState<string | null>(null);
  return <form className="flex w-full max-w-lg flex-col gap-4" onSubmit={(event) => { event.preventDefault(); setPreview(TokenInput.toLabel(value)); }} onReset={() => { setValue(draft); setPreview(null); }}>
    <Field.Root>
      <Field.Label>Message with references</Field.Label>
      <TokenInput.Root name="message" required value={value} onValueChange={setValue} tokenDeletion="select" onSubmit={(next) => { setPreview(TokenInput.toLabel(next)); }}>
        <TokenInput.Editor aria-label="Message with references" placeholder="Write a message and type @ to mention someone…" />
        <TriggerMenu.Root triggers={[{ char: '@', type: 'mention', items: people }]}>
          <TriggerMenu.Status />
          <TriggerMenu.Content keepMounted aria-label="Message suggestions"><TriggerMenu.Empty /><TriggerMenu.List /></TriggerMenu.Content>
        </TriggerMenu.Root>
      </TokenInput.Root>
      <Field.Description>Type @ to add a person. Backspace selects a chip, then removes it. Enter previews; Shift+Enter adds a line.</Field.Description>
    </Field.Root>
    <div className="flex flex-wrap gap-3"><Button.Root type="submit">Preview message</Button.Root><Button.Root type="reset">Reset message</Button.Root></div>
    <p role="status" aria-label="Message preview" className="whitespace-pre-wrap break-words text-paragraph-sm text-text-sub-600">{preview !== null ? preview : 'No message preview yet.'}</p>
  </form>;
}

export const code = `'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as TokenInput from '@/components/ui/v2/token-input';
import * as TriggerMenu from '@/components/ui/v2/trigger-menu';

const draft: TokenInput.TokenInputValue = ['Review ', { id: 'launch-file', type: 'file', value: 'launch-checklist.md', label: 'launch-checklist.md' }, ' with ', { id: 'ada-mention', type: 'mention', value: 'ada', label: 'Ada Lovelace' }, '.'];
const people = [{ value: 'ada', label: 'Ada Lovelace' }, { value: 'grace', label: 'Grace Hopper' }, { value: 'margaret', label: 'Margaret Hamilton' }];

export function TokenInputDemo() {
  const [value, setValue] = useState<TokenInput.TokenInputValue>(draft);
  const [preview, setPreview] = useState<string | null>(null);
  return <form className="flex w-full max-w-lg flex-col gap-4" onSubmit={(event) => { event.preventDefault(); setPreview(TokenInput.toLabel(value)); }} onReset={() => { setValue(draft); setPreview(null); }}>
    <Field.Root>
      <Field.Label>Message with references</Field.Label>
      <TokenInput.Root name="message" required value={value} onValueChange={setValue} tokenDeletion="select" onSubmit={(next) => { setPreview(TokenInput.toLabel(next)); }}>
        <TokenInput.Editor aria-label="Message with references" placeholder="Write a message and type @ to mention someone…" />
        <TriggerMenu.Root triggers={[{ char: '@', type: 'mention', items: people }]}>
          <TriggerMenu.Status />
          <TriggerMenu.Content keepMounted aria-label="Message suggestions"><TriggerMenu.Empty /><TriggerMenu.List /></TriggerMenu.Content>
        </TriggerMenu.Root>
      </TokenInput.Root>
      <Field.Description>Type @ to add a person. Backspace selects a chip, then removes it. Enter previews; Shift+Enter adds a line.</Field.Description>
    </Field.Root>
    <div className="flex flex-wrap gap-3"><Button.Root type="submit">Preview message</Button.Root><Button.Root type="reset">Reset message</Button.Root></div>
    <p role="status" aria-label="Message preview" className="whitespace-pre-wrap break-words text-paragraph-sm text-text-sub-600">{preview !== null ? preview : 'No message preview yet.'}</p>
  </form>;
}`;
