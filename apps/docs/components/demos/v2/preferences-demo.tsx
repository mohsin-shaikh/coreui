'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as Preferences from '@/components/ui/v2/preferences';
import * as SegmentedControl from '@/components/ui/v2/segmented-control';

const files = [
  { name: 'Product roadmap.pdf', detail: '2.4 MB' }, { name: 'Launch checklist.md', detail: '12 KB' },
  { name: 'Brand assets.zip', detail: '18 MB' }, { name: 'Meeting notes.txt', detail: '8 KB' },
];

function createDemoPreferences() {
  const view = Preferences.createPreference({ values: ['list', 'grid'] as const, defaultValue: 'list', attribute: 'data-demo-view', storage: Preferences.createLocalStorage('coreui-v2-demo-preferences-view') });
  const density = Preferences.createPreference({ values: ['comfortable', 'compact'] as const, defaultValue: 'comfortable', attribute: 'data-demo-density', storage: Preferences.createLocalStorage('coreui-v2-demo-preferences-density') });
  return { view, density, all: [view, density] };
}

export default function PreferencesDemo() {
  const [preferences] = useState(createDemoPreferences);
  const { value: view } = Preferences.usePreference(preferences.view);
  const { value: density } = Preferences.usePreference(preferences.density);
  return <Preferences.Root preferences={preferences.all}>
    <Preferences.Panel aria-label="File display preferences" className="max-w-lg">
      <div><h3 className="text-label-sm">Your file view</h3><p className="mt-1 text-paragraph-xs text-text-sub-600">Layout and spacing are saved in this browser. Reload to keep your choices.</p></div>
      <Field.Root><Field.Label>View layout</Field.Label><SegmentedControl.Root<'list' | 'grid'> value={view} onValueChange={(next, details) => { if (next) preferences.view.set(next, { reason: details.reason, event: details.event }); }}><SegmentedControl.Indicator /><SegmentedControl.Item value="list">List</SegmentedControl.Item><SegmentedControl.Item value="grid">Grid</SegmentedControl.Item></SegmentedControl.Root><Field.Description>Show files as a list or a responsive grid.</Field.Description></Field.Root>
      <Field.Root><Field.Label>Row density</Field.Label><SegmentedControl.Root<'comfortable' | 'compact'> value={density} onValueChange={(next, details) => { if (next) preferences.density.set(next, { reason: details.reason, event: details.event }); }}><SegmentedControl.Indicator /><SegmentedControl.Item value="comfortable">Comfortable</SegmentedControl.Item><SegmentedControl.Item value="compact">Compact</SegmentedControl.Item></SegmentedControl.Root><Field.Description>Adjust the space inside each file card.</Field.Description></Field.Root>
      <ul aria-label="Example files" className="grid grid-cols-1 gap-2 group-data-[demo-view=grid]/preferences:sm:grid-cols-2">{files.map((file) => <li key={file.name} className="flex min-w-0 flex-col gap-1 rounded-10 bg-bg-weak-50 p-4 group-data-[demo-density=compact]/preferences:p-2"><span className="truncate text-label-sm">{file.name}</span><span className="text-paragraph-xs text-text-sub-600">{file.detail}</span></li>)}</ul>
      <Button.Root className="self-start" onClick={(event) => { preferences.view.set('list', { reason: 'press', event: event.nativeEvent }); preferences.density.set('comfortable', { reason: 'press', event: event.nativeEvent }); }}>Reset preferences</Button.Root>
    </Preferences.Panel>
  </Preferences.Root>;
}

export const code = `'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as Preferences from '@/components/ui/v2/preferences';
import * as SegmentedControl from '@/components/ui/v2/segmented-control';

const files = [
  { name: 'Product roadmap.pdf', detail: '2.4 MB' }, { name: 'Launch checklist.md', detail: '12 KB' },
  { name: 'Brand assets.zip', detail: '18 MB' }, { name: 'Meeting notes.txt', detail: '8 KB' },
];

function createDemoPreferences() {
  const view = Preferences.createPreference({ values: ['list', 'grid'] as const, defaultValue: 'list', attribute: 'data-demo-view', storage: Preferences.createLocalStorage('coreui-v2-demo-preferences-view') });
  const density = Preferences.createPreference({ values: ['comfortable', 'compact'] as const, defaultValue: 'comfortable', attribute: 'data-demo-density', storage: Preferences.createLocalStorage('coreui-v2-demo-preferences-density') });
  return { view, density, all: [view, density] };
}

export function PreferencesDemo() {
  const [preferences] = useState(createDemoPreferences);
  const { value: view } = Preferences.usePreference(preferences.view);
  const { value: density } = Preferences.usePreference(preferences.density);
  return <Preferences.Root preferences={preferences.all}>
    <Preferences.Panel aria-label="File display preferences" className="max-w-lg">
      <div><h3 className="text-label-sm">Your file view</h3><p className="mt-1 text-paragraph-xs text-text-sub-600">Layout and spacing are saved in this browser. Reload to keep your choices.</p></div>
      <Field.Root><Field.Label>View layout</Field.Label><SegmentedControl.Root<'list' | 'grid'> value={view} onValueChange={(next, details) => { if (next) preferences.view.set(next, { reason: details.reason, event: details.event }); }}><SegmentedControl.Indicator /><SegmentedControl.Item value="list">List</SegmentedControl.Item><SegmentedControl.Item value="grid">Grid</SegmentedControl.Item></SegmentedControl.Root><Field.Description>Show files as a list or a responsive grid.</Field.Description></Field.Root>
      <Field.Root><Field.Label>Row density</Field.Label><SegmentedControl.Root<'comfortable' | 'compact'> value={density} onValueChange={(next, details) => { if (next) preferences.density.set(next, { reason: details.reason, event: details.event }); }}><SegmentedControl.Indicator /><SegmentedControl.Item value="comfortable">Comfortable</SegmentedControl.Item><SegmentedControl.Item value="compact">Compact</SegmentedControl.Item></SegmentedControl.Root><Field.Description>Adjust the space inside each file card.</Field.Description></Field.Root>
      <ul aria-label="Example files" className="grid grid-cols-1 gap-2 group-data-[demo-view=grid]/preferences:sm:grid-cols-2">{files.map((file) => <li key={file.name} className="flex min-w-0 flex-col gap-1 rounded-10 bg-bg-weak-50 p-4 group-data-[demo-density=compact]/preferences:p-2"><span className="truncate text-label-sm">{file.name}</span><span className="text-paragraph-xs text-text-sub-600">{file.detail}</span></li>)}</ul>
      <Button.Root className="self-start" onClick={(event) => { preferences.view.set('list', { reason: 'press', event: event.nativeEvent }); preferences.density.set('comfortable', { reason: 'press', event: event.nativeEvent }); }}>Reset preferences</Button.Root>
    </Preferences.Panel>
  </Preferences.Root>;
}`;
