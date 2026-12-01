'use client';

import { useState } from 'react';

import * as Menubar from '@/components/ui/v2/menubar';

const edits = [
  { value: 'Undo edit', label: 'Undo edit', disabled: true },
  { value: 'Copy selection', label: 'Copy selection', shortcut: 'mod+shift+c' },
  { value: 'Find text', label: 'Find text' },
];
const appearances = ['Light', 'Dark', 'System'] as const;

export default function MenubarDemo() {
  const [ruler, setRuler] = useState(false);
  const [wordCount, setWordCount] = useState(true);
  const [appearance, setAppearance] = useState<(typeof appearances)[number] | null>('System');
  const [result, setResult] = useState('No action run yet.');
  const run = (value: string) => setResult('Ran ' + value + '.');

  return <div className="flex w-full max-w-md flex-col items-start gap-4">
    <Menubar.Root aria-label="Document editor">
      <Menubar.Menu onAction={run}>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item value="New document">New document</Menubar.Item>
          <Menubar.Item value="Open document">Open document</Menubar.Item>
          <Menubar.Sub>
            <Menubar.SubTrigger>Export document</Menubar.SubTrigger>
            <Menubar.SubContent>
              <Menubar.Item value="Export PDF">PDF</Menubar.Item>
              <Menubar.Item value="Export Markdown">Markdown</Menubar.Item>
            </Menubar.SubContent>
          </Menubar.Sub>
          <Menubar.Separator />
          <Menubar.Item value="Print document" disabled>Print document</Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu items={edits} onAction={run}>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Content>
          {edits.map((item) => <Menubar.Item key={item.value} value={item.value} disabled={item.disabled} shortcut={item.shortcut}>{item.label}</Menubar.Item>)}
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.CheckboxItem value="ruler" checked={ruler} onCheckedChange={setRuler}><Menubar.ItemIndicator />Show ruler</Menubar.CheckboxItem>
          <Menubar.CheckboxItem value="word-count" checked={wordCount} onCheckedChange={setWordCount}><Menubar.ItemIndicator />Show word count</Menubar.CheckboxItem>
          <Menubar.Separator />
          <Menubar.RadioGroup value={appearance} onValueChange={setAppearance}>
            <Menubar.GroupLabel>Appearance</Menubar.GroupLabel>
            {appearances.map((value) => <Menubar.RadioItem key={value} value={value}><Menubar.ItemIndicator />{value}</Menubar.RadioItem>)}
          </Menubar.RadioGroup>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger disabled>Share</Menubar.Trigger>
        <Menubar.Content><Menubar.Item value="Share document">Share document</Menubar.Item></Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
    <p className="text-paragraph-sm text-text-sub-600">Ruler: {ruler ? 'On' : 'Off'} · Word count: {wordCount ? 'On' : 'Off'} · Appearance: {appearance}</p>
    <output aria-label="Editor action" className="text-paragraph-sm text-text-sub-600">{result}</output>
  </div>;
}

export const code = `'use client';

import { useState } from 'react';

import * as Menubar from '@/components/ui/v2/menubar';

const edits = [
  { value: 'Undo edit', label: 'Undo edit', disabled: true },
  { value: 'Copy selection', label: 'Copy selection', shortcut: 'mod+shift+c' },
  { value: 'Find text', label: 'Find text' },
];
const appearances = ['Light', 'Dark', 'System'] as const;

export function MenubarDemo() {
  const [ruler, setRuler] = useState(false);
  const [wordCount, setWordCount] = useState(true);
  const [appearance, setAppearance] = useState<(typeof appearances)[number] | null>('System');
  const [result, setResult] = useState('No action run yet.');
  const run = (value: string) => setResult('Ran ' + value + '.');

  return <div className="flex w-full max-w-md flex-col items-start gap-4">
    <Menubar.Root aria-label="Document editor">
      <Menubar.Menu onAction={run}>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item value="New document">New document</Menubar.Item>
          <Menubar.Item value="Open document">Open document</Menubar.Item>
          <Menubar.Sub>
            <Menubar.SubTrigger>Export document</Menubar.SubTrigger>
            <Menubar.SubContent>
              <Menubar.Item value="Export PDF">PDF</Menubar.Item>
              <Menubar.Item value="Export Markdown">Markdown</Menubar.Item>
            </Menubar.SubContent>
          </Menubar.Sub>
          <Menubar.Separator />
          <Menubar.Item value="Print document" disabled>Print document</Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu items={edits} onAction={run}>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Content>
          {edits.map((item) => <Menubar.Item key={item.value} value={item.value} disabled={item.disabled} shortcut={item.shortcut}>{item.label}</Menubar.Item>)}
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.CheckboxItem value="ruler" checked={ruler} onCheckedChange={setRuler}><Menubar.ItemIndicator />Show ruler</Menubar.CheckboxItem>
          <Menubar.CheckboxItem value="word-count" checked={wordCount} onCheckedChange={setWordCount}><Menubar.ItemIndicator />Show word count</Menubar.CheckboxItem>
          <Menubar.Separator />
          <Menubar.RadioGroup value={appearance} onValueChange={setAppearance}>
            <Menubar.GroupLabel>Appearance</Menubar.GroupLabel>
            {appearances.map((value) => <Menubar.RadioItem key={value} value={value}><Menubar.ItemIndicator />{value}</Menubar.RadioItem>)}
          </Menubar.RadioGroup>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger disabled>Share</Menubar.Trigger>
        <Menubar.Content><Menubar.Item value="Share document">Share document</Menubar.Item></Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
    <p className="text-paragraph-sm text-text-sub-600">Ruler: {ruler ? 'On' : 'Off'} · Word count: {wordCount ? 'On' : 'Off'} · Appearance: {appearance}</p>
    <output aria-label="Editor action" className="text-paragraph-sm text-text-sub-600">{result}</output>
  </div>;
}`;
