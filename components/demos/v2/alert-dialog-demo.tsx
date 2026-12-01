'use client';

import { useState } from 'react';

import * as AlertDialog from '@/components/ui/v2/alert-dialog';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as Textarea from '@/components/ui/v2/textarea';

const exampleDraft = 'Draft ideas for the next release.';

export default function AlertDialogDemo() {
  const [draft, setDraft] = useState(exampleDraft);
  const [result, setResult] = useState('');

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field.Root name="draft">
        <Field.Label>Draft</Field.Label>
        <Textarea.Root value={draft} onValueChange={setDraft} placeholder="Start a new draft" />
      </Field.Root>
      <div className="flex flex-wrap gap-3">
        <AlertDialog.Root onOpenChange={(open, details) => {
          if (open) { setResult(''); return; }
          if (details.returnValue === 'confirm') {
            setDraft('');
            setResult('Draft discarded.');
          } else {
            setResult('Draft kept.');
          }
        }}>
          <AlertDialog.Trigger>Discard draft</AlertDialog.Trigger>
          <AlertDialog.Backdrop />
          <AlertDialog.Content>
            <div className="space-y-2 p-5">
              <AlertDialog.Title>Discard unsaved changes?</AlertDialog.Title>
              <AlertDialog.Description>
                Your draft text will be cleared. Choose Cancel to keep editing.
              </AlertDialog.Description>
            </div>
            <div className="flex flex-wrap justify-end gap-3 border-t border-stroke-soft-200 px-5 py-4">
              <AlertDialog.Close value="cancel">Cancel</AlertDialog.Close>
              <AlertDialog.Close value="confirm" variant="error" mode="filled" data-agent-confirm="Clears the draft text.">Discard changes</AlertDialog.Close>
            </div>
          </AlertDialog.Content>
        </AlertDialog.Root>
        <Button.Root type="button" onClick={() => { setDraft(exampleDraft); setResult(''); }}>Restore example</Button.Root>
      </div>
      <output aria-label="Draft result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </div>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as AlertDialog from '@/components/ui/v2/alert-dialog';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as Textarea from '@/components/ui/v2/textarea';

const exampleDraft = 'Draft ideas for the next release.';

export function AlertDialogDemo() {
  const [draft, setDraft] = useState(exampleDraft);
  const [result, setResult] = useState('');

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field.Root name="draft">
        <Field.Label>Draft</Field.Label>
        <Textarea.Root value={draft} onValueChange={setDraft} placeholder="Start a new draft" />
      </Field.Root>
      <div className="flex flex-wrap gap-3">
        <AlertDialog.Root onOpenChange={(open, details) => {
          if (open) { setResult(''); return; }
          if (details.returnValue === 'confirm') {
            setDraft('');
            setResult('Draft discarded.');
          } else {
            setResult('Draft kept.');
          }
        }}>
          <AlertDialog.Trigger>Discard draft</AlertDialog.Trigger>
          <AlertDialog.Backdrop />
          <AlertDialog.Content>
            <div className="space-y-2 p-5">
              <AlertDialog.Title>Discard unsaved changes?</AlertDialog.Title>
              <AlertDialog.Description>
                Your draft text will be cleared. Choose Cancel to keep editing.
              </AlertDialog.Description>
            </div>
            <div className="flex flex-wrap justify-end gap-3 border-t border-stroke-soft-200 px-5 py-4">
              <AlertDialog.Close value="cancel">Cancel</AlertDialog.Close>
              <AlertDialog.Close value="confirm" variant="error" mode="filled" data-agent-confirm="Clears the draft text.">Discard changes</AlertDialog.Close>
            </div>
          </AlertDialog.Content>
        </AlertDialog.Root>
        <Button.Root type="button" onClick={() => { setDraft(exampleDraft); setResult(''); }}>Restore example</Button.Root>
      </div>
      <output aria-label="Draft result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </div>
  );
}`;
