'use client';

import { useState } from 'react';
import { RiAddLine, RiArrowLeftLine, RiCalendarLine, RiCloseLine, RiDownloadLine, RiPaletteLine, RiSearchLine, RiUserLine } from '@remixicon/react';

import * as Command from '@/components/ui/v2/command';
import * as Dialog from '@/components/ui/v2/dialog';

const actions = [
  { value: 'document', label: 'Create document', icon: RiAddLine, shortcut: 'mod+shift+n' },
  { value: 'calendar', label: 'Open calendar', icon: RiCalendarLine, keywords: ['schedule'] },
  { value: 'export', label: 'Export workspace', icon: RiDownloadLine, disabled: true },
];
const themes = [{ value: 'light', label: 'Light appearance' }, { value: 'dark', label: 'Dark appearance' }, { value: 'system', label: 'System appearance' }];

export default function CommandDemo() {
  const [open, setOpen] = useState(false);
  const [controller] = useState(() => Command.createCommandController());
  const [pages, setPages] = useState<string[]>([]);
  const [result, setResult] = useState('No action run yet.');

  return <div className="flex w-full max-w-md flex-col gap-4">
    <Dialog.Root open={open} onOpenChange={(next) => {
      if (next) setPages([]);
      setOpen(next);
    }}>
      <Dialog.Trigger className="self-start">Open command menu</Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Content className="max-h-[calc(100dvh-2rem)] w-[min(520px,calc(100%-2rem))] overflow-y-auto">
        <Dialog.Title className="sr-only">Command palette</Dialog.Title>
        <Command.Root className="shadow-none ring-0" aria-label="Workspace actions" controller={controller} pages={pages} onPagesChange={setPages} onAction={(value) => {
          if (value === 'back') controller.pop();
          else if (value !== 'appearance') { setResult('Ran ' + ([...actions, ...themes, { value: 'profile', label: 'Edit profile' }].find((item) => item.value === value)?.label ?? value) + '.'); setOpen(false); }
        }}>
          <Command.InputGroup>
            <RiSearchLine aria-hidden="true" className="size-5 shrink-0 text-text-sub-600" />
            <Command.Input aria-label="Find a command" placeholder={pages.length ? 'Search appearance options' : 'Search workspace commands'} />
            <Dialog.Close aria-label="Close command menu" className="h-8 w-8 shrink-0 bg-transparent p-0 text-text-sub-600 shadow-none ring-0 hover:bg-bg-weak-50 hover:text-text-strong-950">
              <RiCloseLine aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </Command.InputGroup>
          <p className="px-5 pt-3 text-label-xs text-text-sub-600">{pages.length ? 'Appearance options' : 'Workspace commands'}</p>
          <Command.Empty>No matching commands.</Command.Empty>
          <Command.List>
            <Command.Page>
              <Command.Group>
                <Command.GroupLabel>Workspace</Command.GroupLabel>
                {actions.map((item) => <Command.Item key={item.value} value={item.value} label={item.label} keywords={item.keywords} disabled={item.disabled} shortcut={item.shortcut}>
                  <Command.ItemIcon><item.icon aria-hidden="true" /></Command.ItemIcon>
                  <Command.ItemText>{item.label}</Command.ItemText>
                  <Command.Shortcut />
                </Command.Item>)}
              </Command.Group>
              <Command.Separator />
              <Command.Group>
                <Command.GroupLabel>Preferences</Command.GroupLabel>
                <Command.Item value="appearance" page="appearance" label="Choose appearance">
                  <Command.ItemIcon><RiPaletteLine aria-hidden="true" /></Command.ItemIcon>
                  <Command.ItemText>Choose appearance</Command.ItemText>
                </Command.Item>
                <Command.Item value="profile" label="Edit profile" shortcut="mod+shift+e">
                  <Command.ItemIcon><RiUserLine aria-hidden="true" /></Command.ItemIcon>
                  <Command.ItemText>Edit profile</Command.ItemText><Command.Shortcut />
                </Command.Item>
              </Command.Group>
            </Command.Page>
            <Command.Page value="appearance">
              {themes.map((item) => <Command.Item key={item.value} value={item.value} label={item.label}><Command.ItemText>{item.label}</Command.ItemText></Command.Item>)}
              <Command.Item value="back" label="Return to workspace"><Command.ItemIcon mirror><RiArrowLeftLine aria-hidden="true" /></Command.ItemIcon><Command.ItemText>Return to workspace</Command.ItemText></Command.Item>
            </Command.Page>
          </Command.List>
          <p className="border-t border-stroke-soft-200 px-5 py-3 text-paragraph-xs text-text-sub-600">↑ ↓ Navigate · Enter Run · Esc Clear or go back</p>
        </Command.Root>
      </Dialog.Content>
    </Dialog.Root>
    <output aria-label="Command result" className="text-paragraph-sm text-text-sub-600">{result}</output>
  </div>;
}

export const code = `'use client';

import { useState } from 'react';
import { RiAddLine, RiArrowLeftLine, RiCalendarLine, RiCloseLine, RiDownloadLine, RiPaletteLine, RiSearchLine, RiUserLine } from '@remixicon/react';

import * as Command from '@/components/ui/v2/command';
import * as Dialog from '@/components/ui/v2/dialog';

const actions = [
  { value: 'document', label: 'Create document', icon: RiAddLine, shortcut: 'mod+shift+n' },
  { value: 'calendar', label: 'Open calendar', icon: RiCalendarLine, keywords: ['schedule'] },
  { value: 'export', label: 'Export workspace', icon: RiDownloadLine, disabled: true },
];
const themes = [{ value: 'light', label: 'Light appearance' }, { value: 'dark', label: 'Dark appearance' }, { value: 'system', label: 'System appearance' }];

export function CommandDemo() {
  const [open, setOpen] = useState(false);
  const [controller] = useState(() => Command.createCommandController());
  const [pages, setPages] = useState<string[]>([]);
  const [result, setResult] = useState('No action run yet.');

  return <div className="flex w-full max-w-md flex-col gap-4">
    <Dialog.Root open={open} onOpenChange={(next) => {
      if (next) setPages([]);
      setOpen(next);
    }}>
      <Dialog.Trigger className="self-start">Open command menu</Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Content className="max-h-[calc(100dvh-2rem)] w-[min(520px,calc(100%-2rem))] overflow-y-auto">
        <Dialog.Title className="sr-only">Command palette</Dialog.Title>
        <Command.Root className="shadow-none ring-0" aria-label="Workspace actions" controller={controller} pages={pages} onPagesChange={setPages} onAction={(value) => {
          if (value === 'back') controller.pop();
          else if (value !== 'appearance') { setResult('Ran ' + ([...actions, ...themes, { value: 'profile', label: 'Edit profile' }].find((item) => item.value === value)?.label ?? value) + '.'); setOpen(false); }
        }}>
          <Command.InputGroup>
            <RiSearchLine aria-hidden="true" className="size-5 shrink-0 text-text-sub-600" />
            <Command.Input aria-label="Find a command" placeholder={pages.length ? 'Search appearance options' : 'Search workspace commands'} />
            <Dialog.Close aria-label="Close command menu" className="h-8 w-8 shrink-0 bg-transparent p-0 text-text-sub-600 shadow-none ring-0 hover:bg-bg-weak-50 hover:text-text-strong-950">
              <RiCloseLine aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </Command.InputGroup>
          <p className="px-5 pt-3 text-label-xs text-text-sub-600">{pages.length ? 'Appearance options' : 'Workspace commands'}</p>
          <Command.Empty>No matching commands.</Command.Empty>
          <Command.List>
            <Command.Page>
              <Command.Group>
                <Command.GroupLabel>Workspace</Command.GroupLabel>
                {actions.map((item) => <Command.Item key={item.value} value={item.value} label={item.label} keywords={item.keywords} disabled={item.disabled} shortcut={item.shortcut}>
                  <Command.ItemIcon><item.icon aria-hidden="true" /></Command.ItemIcon>
                  <Command.ItemText>{item.label}</Command.ItemText>
                  <Command.Shortcut />
                </Command.Item>)}
              </Command.Group>
              <Command.Separator />
              <Command.Group>
                <Command.GroupLabel>Preferences</Command.GroupLabel>
                <Command.Item value="appearance" page="appearance" label="Choose appearance">
                  <Command.ItemIcon><RiPaletteLine aria-hidden="true" /></Command.ItemIcon>
                  <Command.ItemText>Choose appearance</Command.ItemText>
                </Command.Item>
                <Command.Item value="profile" label="Edit profile" shortcut="mod+shift+e">
                  <Command.ItemIcon><RiUserLine aria-hidden="true" /></Command.ItemIcon>
                  <Command.ItemText>Edit profile</Command.ItemText><Command.Shortcut />
                </Command.Item>
              </Command.Group>
            </Command.Page>
            <Command.Page value="appearance">
              {themes.map((item) => <Command.Item key={item.value} value={item.value} label={item.label}><Command.ItemText>{item.label}</Command.ItemText></Command.Item>)}
              <Command.Item value="back" label="Return to workspace"><Command.ItemIcon mirror><RiArrowLeftLine aria-hidden="true" /></Command.ItemIcon><Command.ItemText>Return to workspace</Command.ItemText></Command.Item>
            </Command.Page>
          </Command.List>
          <p className="border-t border-stroke-soft-200 px-5 py-3 text-paragraph-xs text-text-sub-600">↑ ↓ Navigate · Enter Run · Esc Clear or go back</p>
        </Command.Root>
      </Dialog.Content>
    </Dialog.Root>
    <output aria-label="Command result" className="text-paragraph-sm text-text-sub-600">{result}</output>
  </div>;
}`;
