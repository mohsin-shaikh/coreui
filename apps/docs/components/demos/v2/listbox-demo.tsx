'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as Listbox from '@/components/ui/v2/listbox';

const workspaces = [
  { value: 'personal', label: 'Personal workspace' },
  { value: 'design', label: 'Design team' },
  { value: 'engineering', label: 'Engineering team' },
  { value: 'operations', label: 'Operations team', disabled: true },
];
const topics = [
  { value: 'comments', label: 'Comments' },
  { value: 'mentions', label: 'Mentions' },
  { value: 'releases', label: 'Releases' },
  { value: 'billing', label: 'Billing', disabled: true },
];

export default function ListboxDemo() {
  const [workspace, setWorkspace] = useState<string | null>('design');
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['mentions']);
  const [result, setResult] = useState('');

  return (
    <form className="flex w-full max-w-sm flex-col gap-5" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const label = workspaces.find((item) => item.value === data.get('workspace'))?.label;
      const count = data.getAll('topics').length;
      setResult('Saved ' + label + ' with ' + count + (count === 1 ? ' topic.' : ' topics.'));
    }} onReset={() => setResult('')}>
      <Field.Root name="workspace">
        <Field.Label>Workspace</Field.Label>
        <Listbox.Root defaultValue="design" required deselectable onValueChange={setWorkspace}>
          <Listbox.Group>
            <Listbox.GroupLabel>Personal</Listbox.GroupLabel>
            <Listbox.Item value="personal">Personal workspace<Listbox.Indicator /></Listbox.Item>
          </Listbox.Group>
          <Listbox.Separator />
          <Listbox.Group>
            <Listbox.GroupLabel>Teams</Listbox.GroupLabel>
            {workspaces.slice(1).map((item) => <Listbox.Item key={item.value} value={item.value} disabled={item.disabled}>{item.label}<Listbox.Indicator /></Listbox.Item>)}
          </Listbox.Group>
        </Listbox.Root>
        <Field.Description>Choose a workspace. Press the selected option again to clear it.</Field.Description>
        <Field.Error match="valueMissing">Choose a workspace.</Field.Error>
      </Field.Root>
      <Field.Root name="topics">
        <Field.Label>Notifications</Field.Label>
        <Listbox.Root multiple defaultValue={['mentions']} onValueChange={setSelectedTopics}>
          {topics.map((item) => <Listbox.Item key={item.value} value={item.value} disabled={item.disabled}>{item.label}<Listbox.Indicator /></Listbox.Item>)}
        </Listbox.Root>
        <Field.Description>Select several topics. Hold Shift to select a range.</Field.Description>
      </Field.Root>
      <p className="text-paragraph-sm text-text-sub-600">
        {workspaces.find((item) => item.value === workspace)?.label ?? 'No workspace selected'} · {selectedTopics.length} {selectedTopics.length === 1 ? 'topic' : 'topics'} selected
      </p>
      <div className="flex gap-3">
        <Button.Root type="submit">Save preferences</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset preferences</Button.Root>
      </div>
      <output aria-label="Preference result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as Listbox from '@/components/ui/v2/listbox';

const workspaces = [
  { value: 'personal', label: 'Personal workspace' },
  { value: 'design', label: 'Design team' },
  { value: 'engineering', label: 'Engineering team' },
  { value: 'operations', label: 'Operations team', disabled: true },
];
const topics = [
  { value: 'comments', label: 'Comments' },
  { value: 'mentions', label: 'Mentions' },
  { value: 'releases', label: 'Releases' },
  { value: 'billing', label: 'Billing', disabled: true },
];

export function ListboxDemo() {
  const [workspace, setWorkspace] = useState<string | null>('design');
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['mentions']);
  const [result, setResult] = useState('');

  return (
    <form className="flex w-full max-w-sm flex-col gap-5" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const label = workspaces.find((item) => item.value === data.get('workspace'))?.label;
      const count = data.getAll('topics').length;
      setResult('Saved ' + label + ' with ' + count + (count === 1 ? ' topic.' : ' topics.'));
    }} onReset={() => setResult('')}>
      <Field.Root name="workspace">
        <Field.Label>Workspace</Field.Label>
        <Listbox.Root defaultValue="design" required deselectable onValueChange={setWorkspace}>
          <Listbox.Group>
            <Listbox.GroupLabel>Personal</Listbox.GroupLabel>
            <Listbox.Item value="personal">Personal workspace<Listbox.Indicator /></Listbox.Item>
          </Listbox.Group>
          <Listbox.Separator />
          <Listbox.Group>
            <Listbox.GroupLabel>Teams</Listbox.GroupLabel>
            {workspaces.slice(1).map((item) => <Listbox.Item key={item.value} value={item.value} disabled={item.disabled}>{item.label}<Listbox.Indicator /></Listbox.Item>)}
          </Listbox.Group>
        </Listbox.Root>
        <Field.Description>Choose a workspace. Press the selected option again to clear it.</Field.Description>
        <Field.Error match="valueMissing">Choose a workspace.</Field.Error>
      </Field.Root>
      <Field.Root name="topics">
        <Field.Label>Notifications</Field.Label>
        <Listbox.Root multiple defaultValue={['mentions']} onValueChange={setSelectedTopics}>
          {topics.map((item) => <Listbox.Item key={item.value} value={item.value} disabled={item.disabled}>{item.label}<Listbox.Indicator /></Listbox.Item>)}
        </Listbox.Root>
        <Field.Description>Select several topics. Hold Shift to select a range.</Field.Description>
      </Field.Root>
      <p className="text-paragraph-sm text-text-sub-600">
        {workspaces.find((item) => item.value === workspace)?.label ?? 'No workspace selected'} · {selectedTopics.length} {selectedTopics.length === 1 ? 'topic' : 'topics'} selected
      </p>
      <div className="flex gap-3">
        <Button.Root type="submit">Save preferences</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset preferences</Button.Root>
      </div>
      <output aria-label="Preference result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}`;
