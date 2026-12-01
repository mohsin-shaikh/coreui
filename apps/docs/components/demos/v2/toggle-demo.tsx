'use client';

import { useState } from 'react';

import * as Toggle from '@/components/ui/v2/toggle';
import { cn } from '@/utils/cn';

export default function ToggleDemo() {
  const [pinned, setPinned] = useState(false);
  const [formats, setFormats] = useState<string[]>([]);
  const [alignment, setAlignment] = useState<string[]>(['start']);

  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <div className="flex items-center gap-3">
        <Toggle.Root pressed={pinned} onPressedChange={setPinned}>
          <Toggle.Icon>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="m12 2 6 6-3 1-3 4-1 3-3-3-5 5m5-5-3-3 3-1 4-3 1-3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Toggle.Icon>
          Pin document
        </Toggle.Root>
        <output aria-label="Document pin status" className="text-paragraph-sm text-text-sub-600">{pinned ? 'Pinned' : 'Not pinned'}</output>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-label-sm text-text-strong-950">Text formatting</p>
        <Toggle.Group multiple aria-label="Text formatting" value={formats} onValueChange={setFormats}>
          <Toggle.Root value="bold" className="font-semibold">Bold</Toggle.Root>
          <Toggle.Root value="italic" className="italic">Italic</Toggle.Root>
          <Toggle.Root value="underline" className="underline">Underline</Toggle.Root>
          <Toggle.Root value="strikethrough" disabled className="line-through">Strikethrough</Toggle.Root>
        </Toggle.Group>
        <p className="text-paragraph-xs text-text-sub-600">Strikethrough is unavailable for this document.</p>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-label-sm text-text-strong-950">Text alignment</p>
        <Toggle.Group aria-label="Text alignment" value={alignment} onValueChange={setAlignment} deselectable={false}>
          <Toggle.Root value="start">Align start</Toggle.Root>
          <Toggle.Root value="center">Align center</Toggle.Root>
          <Toggle.Root value="end">Align end</Toggle.Root>
        </Toggle.Group>
      </div>
      <p
        aria-label="Text preview"
        className={cn(
          'rounded-xl bg-bg-weak-50 p-4 text-paragraph-sm text-text-strong-950',
          formats.includes('bold') && 'font-semibold',
          formats.includes('italic') && 'italic',
          formats.includes('underline') && 'underline',
          alignment[0] === 'start' && 'text-start',
          alignment[0] === 'center' && 'text-center',
          alignment[0] === 'end' && 'text-end',
        )}
      >
        Make every detail count.
      </p>
    </div>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Toggle from '@/components/ui/v2/toggle';
import { cn } from '@/utils/cn';

export function ToggleDemo() {
  const [pinned, setPinned] = useState(false);
  const [formats, setFormats] = useState<string[]>([]);
  const [alignment, setAlignment] = useState<string[]>(['start']);

  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <div className="flex items-center gap-3">
        <Toggle.Root pressed={pinned} onPressedChange={setPinned}>
          <Toggle.Icon>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="m12 2 6 6-3 1-3 4-1 3-3-3-5 5m5-5-3-3 3-1 4-3 1-3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Toggle.Icon>
          Pin document
        </Toggle.Root>
        <output aria-label="Document pin status" className="text-paragraph-sm text-text-sub-600">{pinned ? 'Pinned' : 'Not pinned'}</output>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-label-sm text-text-strong-950">Text formatting</p>
        <Toggle.Group multiple aria-label="Text formatting" value={formats} onValueChange={setFormats}>
          <Toggle.Root value="bold" className="font-semibold">Bold</Toggle.Root>
          <Toggle.Root value="italic" className="italic">Italic</Toggle.Root>
          <Toggle.Root value="underline" className="underline">Underline</Toggle.Root>
          <Toggle.Root value="strikethrough" disabled className="line-through">Strikethrough</Toggle.Root>
        </Toggle.Group>
        <p className="text-paragraph-xs text-text-sub-600">Strikethrough is unavailable for this document.</p>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-label-sm text-text-strong-950">Text alignment</p>
        <Toggle.Group aria-label="Text alignment" value={alignment} onValueChange={setAlignment} deselectable={false}>
          <Toggle.Root value="start">Align start</Toggle.Root>
          <Toggle.Root value="center">Align center</Toggle.Root>
          <Toggle.Root value="end">Align end</Toggle.Root>
        </Toggle.Group>
      </div>
      <p
        aria-label="Text preview"
        className={cn(
          'rounded-xl bg-bg-weak-50 p-4 text-paragraph-sm text-text-strong-950',
          formats.includes('bold') && 'font-semibold',
          formats.includes('italic') && 'italic',
          formats.includes('underline') && 'underline',
          alignment[0] === 'start' && 'text-start',
          alignment[0] === 'center' && 'text-center',
          alignment[0] === 'end' && 'text-end',
        )}
      >
        Make every detail count.
      </p>
    </div>
  );
}`;
