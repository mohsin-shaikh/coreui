'use client';

import { useState } from 'react';
import * as Tree from '@/components/ui/v2/tree';

const files: Tree.TreeItemData[] = [
  { value: 'app', label: 'app', children: [
    { value: 'app/layout.tsx', label: 'layout.tsx' }, { value: 'app/page.tsx', label: 'page.tsx' },
    { value: 'app/settings', label: 'settings', children: [{ value: 'app/settings/profile.tsx', label: 'profile.tsx' }] },
  ] },
  { value: 'components', label: 'components', children: [{ value: 'components/button.tsx', label: 'button.tsx' }, { value: 'components/card.tsx', label: 'card.tsx' }] },
  { value: 'package.json', label: 'package.json' }, { value: 'README.md', label: 'README.md' },
  { value: 'archive', label: 'Archive (unavailable)', disabled: true },
];
const topics: Tree.TreeItemData[] = [
  { value: 'design', label: 'Design', children: [{ value: 'typography', label: 'Typography' }, { value: 'color', label: 'Color' }] },
  { value: 'development', label: 'Development', children: [{ value: 'react', label: 'React' }, { value: 'accessibility', label: 'Accessibility' }] },
];

export default function TreeDemo() {
  const [selected, setSelected] = useState<string | null>('app/page.tsx');
  const [checked, setChecked] = useState<string[]>(['typography']);
  return <div className="flex w-full max-w-md flex-col gap-6">
    <section aria-label="Project explorer" className="rounded-16 bg-bg-white-0 p-4 ring-1 ring-inset ring-stroke-soft-200">
      <h3 className="mb-3 text-label-sm text-text-strong-950">Project files</h3>
      <Tree.Root aria-label="Project files" items={files} defaultExpanded={['app']} value={selected} onValueChange={setSelected} />
      <p role="status" aria-label="Selected file" className="mt-3 break-all text-paragraph-xs text-text-sub-600">Selected: {selected ?? 'None'}</p>
    </section>
    <section aria-label="Topic preferences" className="rounded-16 bg-bg-white-0 p-4 ring-1 ring-inset ring-stroke-soft-200">
      <h3 className="mb-3 text-label-sm text-text-strong-950">Follow topics</h3>
      <Tree.Root mode="none" aria-label="Follow topics" items={topics} checkable defaultExpanded={['design', 'development']} checked={checked} onCheckedChange={setChecked} />
      <p role="status" aria-label="Followed topics" className="mt-3 text-paragraph-xs text-text-sub-600">{checked.length} topic{checked.length === 1 ? '' : 's'} selected</p>
    </section>
  </div>;
}

export const code = `'use client';

import { useState } from 'react';
import * as Tree from '@/components/ui/v2/tree';

const files: Tree.TreeItemData[] = [
  { value: 'app', label: 'app', children: [
    { value: 'app/layout.tsx', label: 'layout.tsx' }, { value: 'app/page.tsx', label: 'page.tsx' },
    { value: 'app/settings', label: 'settings', children: [{ value: 'app/settings/profile.tsx', label: 'profile.tsx' }] },
  ] },
  { value: 'components', label: 'components', children: [{ value: 'components/button.tsx', label: 'button.tsx' }, { value: 'components/card.tsx', label: 'card.tsx' }] },
  { value: 'package.json', label: 'package.json' }, { value: 'README.md', label: 'README.md' },
  { value: 'archive', label: 'Archive (unavailable)', disabled: true },
];
const topics: Tree.TreeItemData[] = [
  { value: 'design', label: 'Design', children: [{ value: 'typography', label: 'Typography' }, { value: 'color', label: 'Color' }] },
  { value: 'development', label: 'Development', children: [{ value: 'react', label: 'React' }, { value: 'accessibility', label: 'Accessibility' }] },
];

export function TreeDemo() {
  const [selected, setSelected] = useState<string | null>('app/page.tsx');
  const [checked, setChecked] = useState<string[]>(['typography']);
  return <div className="flex w-full max-w-md flex-col gap-6">
    <section aria-label="Project explorer" className="rounded-16 bg-bg-white-0 p-4 ring-1 ring-inset ring-stroke-soft-200">
      <h3 className="mb-3 text-label-sm text-text-strong-950">Project files</h3>
      <Tree.Root aria-label="Project files" items={files} defaultExpanded={['app']} value={selected} onValueChange={setSelected} />
      <p role="status" aria-label="Selected file" className="mt-3 break-all text-paragraph-xs text-text-sub-600">Selected: {selected ?? 'None'}</p>
    </section>
    <section aria-label="Topic preferences" className="rounded-16 bg-bg-white-0 p-4 ring-1 ring-inset ring-stroke-soft-200">
      <h3 className="mb-3 text-label-sm text-text-strong-950">Follow topics</h3>
      <Tree.Root mode="none" aria-label="Follow topics" items={topics} checkable defaultExpanded={['design', 'development']} checked={checked} onCheckedChange={setChecked} />
      <p role="status" aria-label="Followed topics" className="mt-3 text-paragraph-xs text-text-sub-600">{checked.length} topic{checked.length === 1 ? '' : 's'} selected</p>
    </section>
  </div>;
}`;
