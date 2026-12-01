'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Combobox from '@/components/ui/v2/combobox';
import * as Field from '@/components/ui/v2/field';

const frameworks = [
  { value: 'next', label: 'Next.js' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'remix', label: 'Remix' },
  { value: 'astro', label: 'Astro' },
  { value: 'sveltekit', label: 'SvelteKit' },
];
const frameworkLabel = (value: string) => frameworks.find((item) => item.value === value)?.label ?? value;

function Options() {
  return <Combobox.Content>
    <Combobox.Empty>No frameworks found.</Combobox.Empty>
    <Combobox.List>
      {frameworks.map((item) => <Combobox.Item key={item.value} value={item.value} label={item.label} disabled={item.value === 'remix'}>
        <Combobox.ItemText>{item.label}</Combobox.ItemText>
        <Combobox.ItemIndicator />
      </Combobox.Item>)}
    </Combobox.List>
  </Combobox.Content>;
}

export default function ComboboxDemo() {
  const [primary, setPrimary] = useState<string | null>('next');
  const [comparison, setComparison] = useState(['astro']);
  const [result, setResult] = useState('');

  return (
    <form className="flex w-full max-w-sm flex-col gap-5" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      setResult('Saved: ' + data.get('primary') + '; compare: ' + (data.getAll('comparison').join(', ') || 'none') + '.');
    }} onReset={() => setResult('')}>
      <Field.Root>
        <Field.Label>Primary framework</Field.Label>
        <Combobox.Root name="primary" required defaultValue="next" itemToLabel={frameworkLabel} onValueChange={setPrimary} presentation="popover" modal={false}>
          <Combobox.InputGroup>
            <Combobox.Input placeholder="Search frameworks" />
            <Combobox.Clear aria-label="Clear primary choice" />
            <Combobox.Trigger aria-label="Show primary options" />
          </Combobox.InputGroup>
          <Options />
        </Combobox.Root>
        <Field.Description>Choose a framework from the list.</Field.Description>
        <Field.Error match="valueMissing">Select a primary framework.</Field.Error>
      </Field.Root>
      <Combobox.Root multiple name="comparison" defaultValue={['astro']} itemToLabel={frameworkLabel} onValueChange={setComparison} presentation="popover" modal={false}>
        <div className="flex flex-col gap-1.5">
          <Combobox.Label>Compare frameworks</Combobox.Label>
          <Combobox.InputGroup>
            <Combobox.Chips>
              <Combobox.Value>{(state) => (state.value as string[]).map((value, index) => <Combobox.Chip key={value} value={value}>
                <span className="truncate">{state.labels[index]}</span>
                <Combobox.ChipRemove aria-label={'Remove ' + state.labels[index]} />
              </Combobox.Chip>)}</Combobox.Value>
              <Combobox.Input className="h-7 min-w-24 flex-1 px-1" placeholder="Add frameworks" />
            </Combobox.Chips>
            <Combobox.Clear aria-label="Clear comparisons" />
            <Combobox.Trigger aria-label="Show comparison options" />
          </Combobox.InputGroup>
        </div>
        <Options />
      </Combobox.Root>
      <Combobox.Root disabled name="managed" defaultValue="nuxt" itemToLabel={frameworkLabel}>
        <div className="flex flex-col gap-1.5">
          <Combobox.Label>Managed framework</Combobox.Label>
          <Combobox.InputGroup><Combobox.Input /><Combobox.Trigger aria-label="Show managed options" /></Combobox.InputGroup>
        </div>
      </Combobox.Root>
      <p className="text-paragraph-sm text-text-sub-600">Primary: {primary ? frameworkLabel(primary) : 'None'} · Compare: {comparison.map(frameworkLabel).join(', ') || 'None'}</p>
      <div className="flex gap-3">
        <Button.Root type="submit">Save choices</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset choices</Button.Root>
      </div>
      <output aria-label="Framework result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Combobox from '@/components/ui/v2/combobox';
import * as Field from '@/components/ui/v2/field';

const frameworks = [
  { value: 'next', label: 'Next.js' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'remix', label: 'Remix' },
  { value: 'astro', label: 'Astro' },
  { value: 'sveltekit', label: 'SvelteKit' },
];
const frameworkLabel = (value: string) => frameworks.find((item) => item.value === value)?.label ?? value;

function Options() {
  return <Combobox.Content>
    <Combobox.Empty>No frameworks found.</Combobox.Empty>
    <Combobox.List>
      {frameworks.map((item) => <Combobox.Item key={item.value} value={item.value} label={item.label} disabled={item.value === 'remix'}>
        <Combobox.ItemText>{item.label}</Combobox.ItemText>
        <Combobox.ItemIndicator />
      </Combobox.Item>)}
    </Combobox.List>
  </Combobox.Content>;
}

export function ComboboxDemo() {
  const [primary, setPrimary] = useState<string | null>('next');
  const [comparison, setComparison] = useState(['astro']);
  const [result, setResult] = useState('');

  return (
    <form className="flex w-full max-w-sm flex-col gap-5" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      setResult('Saved: ' + data.get('primary') + '; compare: ' + (data.getAll('comparison').join(', ') || 'none') + '.');
    }} onReset={() => setResult('')}>
      <Field.Root>
        <Field.Label>Primary framework</Field.Label>
        <Combobox.Root name="primary" required defaultValue="next" itemToLabel={frameworkLabel} onValueChange={setPrimary} presentation="popover" modal={false}>
          <Combobox.InputGroup>
            <Combobox.Input placeholder="Search frameworks" />
            <Combobox.Clear aria-label="Clear primary choice" />
            <Combobox.Trigger aria-label="Show primary options" />
          </Combobox.InputGroup>
          <Options />
        </Combobox.Root>
        <Field.Description>Choose a framework from the list.</Field.Description>
        <Field.Error match="valueMissing">Select a primary framework.</Field.Error>
      </Field.Root>
      <Combobox.Root multiple name="comparison" defaultValue={['astro']} itemToLabel={frameworkLabel} onValueChange={setComparison} presentation="popover" modal={false}>
        <div className="flex flex-col gap-1.5">
          <Combobox.Label>Compare frameworks</Combobox.Label>
          <Combobox.InputGroup>
            <Combobox.Chips>
              <Combobox.Value>{(state) => (state.value as string[]).map((value, index) => <Combobox.Chip key={value} value={value}>
                <span className="truncate">{state.labels[index]}</span>
                <Combobox.ChipRemove aria-label={'Remove ' + state.labels[index]} />
              </Combobox.Chip>)}</Combobox.Value>
              <Combobox.Input className="h-7 min-w-24 flex-1 px-1" placeholder="Add frameworks" />
            </Combobox.Chips>
            <Combobox.Clear aria-label="Clear comparisons" />
            <Combobox.Trigger aria-label="Show comparison options" />
          </Combobox.InputGroup>
        </div>
        <Options />
      </Combobox.Root>
      <Combobox.Root disabled name="managed" defaultValue="nuxt" itemToLabel={frameworkLabel}>
        <div className="flex flex-col gap-1.5">
          <Combobox.Label>Managed framework</Combobox.Label>
          <Combobox.InputGroup><Combobox.Input /><Combobox.Trigger aria-label="Show managed options" /></Combobox.InputGroup>
        </div>
      </Combobox.Root>
      <p className="text-paragraph-sm text-text-sub-600">Primary: {primary ? frameworkLabel(primary) : 'None'} · Compare: {comparison.map(frameworkLabel).join(', ') || 'None'}</p>
      <div className="flex gap-3">
        <Button.Root type="submit">Save choices</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset choices</Button.Root>
      </div>
      <output aria-label="Framework result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}`;
