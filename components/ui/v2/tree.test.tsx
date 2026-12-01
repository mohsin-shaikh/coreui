import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import TreeDemo from '@/components/demos/v2/tree-demo';
import * as Tree from '@/components/ui/v2/tree';

const agent = createAgent();
const files = () => screen.getByRole('tree', { name: 'Project files' });
const topics = () => screen.getByRole('tree', { name: 'Follow topics' });
const file = (name: string) => within(files()).getByRole('treeitem', { name });
const topic = (name: string) => within(topics()).getByRole('treeitem', { name });
const data: Tree.TreeItemData[] = [{ value: 'folder', label: 'Folder', children: [{ value: 'alpha', label: 'Alpha' }, { value: 'beta', label: 'Beta' }] }, { value: 'readme', label: 'Readme' }];

test('demo names both trees, renders styled hierarchy, and updates controlled file selection', async () => {
  const user = userEvent.setup(); render(<TreeDemo />);
  expect(file('app').getAttribute('aria-expanded')).toBe('true'); expect(file('page.tsx').getAttribute('aria-level')).toBe('2'); expect(file('page.tsx').getAttribute('aria-selected')).toBe('true');
  expect(files().querySelectorAll('[role="treeitem"][tabindex="0"]')).toHaveLength(1);
  await user.click(file('layout.tsx').querySelector('[data-slot="tree-label"]')!);
  expect(screen.getByRole('status', { name: 'Selected file' }).textContent).toBe('Selected: app/layout.tsx');
  expect(file('layout.tsx').getAttribute('aria-selected')).toBe('true'); expect(file('page.tsx').getAttribute('aria-selected')).toBe('false');
});

test('demo branch indicators expand/collapse and disabled files refuse selection', async () => {
  const user = userEvent.setup(); render(<TreeDemo />);
  await user.click(file('components').querySelector('[data-slot="tree-indicator"]')!); expect(file('button.tsx')).toBeTruthy();
  await user.click(file('components').querySelector('[data-slot="tree-indicator"]')!); await waitFor(() => expect(within(files()).queryByRole('treeitem', { name: 'button.tsx' })).toBeNull());
  const disabled = file('Archive (unavailable)'); expect(disabled.getAttribute('aria-disabled')).toBe('true');
  await user.click(disabled.querySelector('[data-slot="tree-label"]')!); expect(screen.getByRole('status', { name: 'Selected file' }).textContent).toBe('Selected: app/page.tsx');
});

test('demo keyboard arrows, Home/End, and typeahead move through visible rows', async () => {
  const user = userEvent.setup(); render(<TreeDemo />);
  const branch = file('components'); branch.focus(); await user.keyboard('{ArrowRight}'); expect(branch.getAttribute('aria-expanded')).toBe('true');
  await user.keyboard('{ArrowRight}'); expect(document.activeElement).toBe(file('button.tsx'));
  await user.keyboard('{ArrowDown}'); expect(document.activeElement).toBe(file('card.tsx')); await user.keyboard('{ArrowUp}'); expect(document.activeElement).toBe(file('button.tsx'));
  await user.keyboard('{ArrowLeft}'); expect(document.activeElement).toBe(branch); await user.keyboard('{ArrowLeft}'); expect(branch.getAttribute('aria-expanded')).toBe('false');
  await user.keyboard('{Home}'); expect(document.activeElement).toBe(file('app')); await user.keyboard('r'); expect(document.activeElement).toBe(file('README.md'));
  await user.keyboard('{End}'); expect(document.activeElement).toBe(file('Archive (unavailable)'));
});

test('demo checkboxes cascade, report mixed state, and update the checked application value', async () => {
  const user = userEvent.setup(); render(<TreeDemo />);
  expect(topic('Design').getAttribute('aria-checked')).toBe('mixed'); expect(topic('Typography').getAttribute('aria-checked')).toBe('true');
  expect(topic('Design').querySelector('[data-slot="tree-checkbox"]')?.hasAttribute('data-indeterminate')).toBe(true);
  await user.click(topic('Development').querySelector('[data-slot="tree-checkbox"]')!); expect(topic('React').getAttribute('aria-checked')).toBe('true'); expect(topic('Accessibility').getAttribute('aria-checked')).toBe('true');
  expect(screen.getByRole('status', { name: 'Followed topics' }).textContent).toBe('3 topics selected');
  topic('Color').focus(); await user.keyboard(' '); expect(topic('Design').getAttribute('aria-checked')).toBe('true'); expect(screen.getByRole('status', { name: 'Followed topics' }).textContent).toBe('4 topics selected');
  topic('Typography').focus(); await user.keyboard(' '); expect(topic('Design').getAttribute('aria-checked')).toBe('mixed');
});

test('multiple selection and current path data retain SDK behavior', async () => {
  const user = userEvent.setup(); const controller = Tree.createTreeController();
  const view = render(<Tree.Root mode="multiple" aria-label="Multiple files" items={data} defaultExpanded={['folder']} controller={controller} />);
  screen.getByRole('treeitem', { name: 'Alpha' }).focus(); await user.keyboard('{Control>}a{/Control}'); expect(controller.getValue()).toEqual(expect.arrayContaining(['alpha', 'beta', 'readme'])); view.unmount();
  render(<Tree.Root mode="none" aria-label="Path navigation" paths={['src/index.ts', 'src/app.ts', 'README.md']} current="src/index.ts" />);
  const current = screen.getByRole('treeitem', { name: 'index.ts' }); expect(current.getAttribute('aria-current')).toBe('page'); expect(screen.getByRole('treeitem', { name: 'src' }).getAttribute('aria-expanded')).toBe('true');
});

test('controlled controllers honor selection cancellation, expansion, checks, and reveal collapsed descendants', async () => {
  const controller = Tree.createTreeController(); const checkController = Tree.createTreeController(); const changed = vi.fn();
  function Controlled() { const [value, setValue] = useState<string | null>(null); const [expanded, setExpanded] = useState<string[]>([]); const [checked, setChecked] = useState<string[]>([]); return <><Tree.Root aria-label="Managed tree" items={data} controller={controller} value={value} onValueChange={(next, details) => { changed(next); if (next === 'beta') details.cancel(); else setValue(next); }} expanded={expanded} onExpandedChange={setExpanded} /><Tree.Root mode="none" aria-label="Managed checks" items={data} checkable controller={checkController} checked={checked} onCheckedChange={setChecked} defaultExpanded={['folder']} /></>; }
  render(<Controlled />); const selection = within(screen.getByRole('tree', { name: 'Managed tree' }));
  await act(async () => { expect(controller.setValue('beta')).toBe(false); }); expect(controller.getValue()).toBeNull();
  await act(async () => { controller.reveal('alpha'); }); await waitFor(() => expect(document.activeElement).toBe(selection.getByRole('treeitem', { name: 'Alpha' })));
  expect(controller.isExpanded('folder')).toBe(true);
  await act(async () => { controller.setValue('alpha'); }); expect(selection.getByRole('treeitem', { name: 'Alpha' }).getAttribute('aria-selected')).toBe('true');
  await act(async () => { checkController.setChecked(['alpha']); }); expect(checkController.checkedState('folder')).toBe('indeterminate');
  await act(async () => { controller.collapseAll(); }); expect(controller.getExpanded()).toEqual([]); await waitFor(() => expect(document.activeElement).toBe(selection.getByRole('treeitem', { name: 'Folder' }))); expect(changed).toHaveBeenCalled();
});

test('manual Enter actions and lazy data children pass through the styled data renderer', async () => {
  const user = userEvent.setup(); const action = vi.fn(); const load = vi.fn();
  function Lazy() { const [items, setItems] = useState<Tree.TreeItemData[]>([{ value: 'remote', label: 'Remote', children: [] }]); return <Tree.Root aria-label="Lazy files" items={items} activation="manual" onAction={action} loadChildren={async (value, { signal }) => { load(value, signal); setItems([{ value: 'remote', label: 'Remote', children: [{ value: 'loaded', label: 'Loaded file' }] }]); }} />; }
  render(<Lazy />); const branch = screen.getByRole('treeitem', { name: 'Remote' }); branch.focus(); await user.keyboard('{ArrowRight}');
  const leaf = await screen.findByRole('treeitem', { name: 'Loaded file' }); expect(load).toHaveBeenCalledOnce(); leaf.focus(); await user.keyboard('{Enter}'); expect(action.mock.calls.at(-1)?.[0]).toBe('loaded');
});

test('styled parts forward refs, state classes, custom rendering and custom checkbox/indicator children', () => {
  const root = createRef<HTMLDivElement>(); const item = createRef<HTMLDivElement>(); const label = createRef<HTMLSpanElement>(); const indicator = createRef<HTMLSpanElement>(); const checkbox = createRef<HTMLSpanElement>(); const group = createRef<HTMLDivElement>();
  render(<Tree.Root ref={root} aria-label="Custom tree" className={() => 'custom-root'} mode="none" checkable defaultExpanded={['folder']}><Tree.Item value="folder" ref={item} className={() => 'custom-item'}><Tree.ItemLabel ref={label} className={() => 'custom-label'}><Tree.ItemIndicator ref={indicator} className={() => 'custom-indicator'}>+</Tree.ItemIndicator><Tree.ItemCheckbox ref={checkbox} className={() => 'custom-checkbox'}>Check</Tree.ItemCheckbox>Folder</Tree.ItemLabel><Tree.Group ref={group} className={() => 'custom-group'}><Tree.Item value="file"><Tree.ItemLabel render={<a href="#file" />}>File link</Tree.ItemLabel></Tree.Item></Tree.Group></Tree.Item></Tree.Root>);
  for (const [ref, name] of [[root, 'root'], [item, 'item'], [label, 'label'], [indicator, 'indicator'], [checkbox, 'checkbox'], [group, 'group']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(indicator.current?.textContent).toBe('+'); expect(checkbox.current?.textContent).toBe('Check'); expect(screen.getByText('File link').getAttribute('href')).toBe('#file');
});

test('server markup renders expanded rows, selected and mixed states, without collapsed descendants', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<TreeDemo />);
  expect(host.querySelectorAll('[role="tree"]')).toHaveLength(2);
  expect(host.querySelector('[role="treeitem"][aria-selected="true"]')?.textContent).toContain('page.tsx');
  expect(host.querySelector('[aria-checked="mixed"]')).toBeTruthy(); expect(host.textContent).not.toContain('profile.tsx'); expect(host.textContent).not.toContain('button.tsx');
});

test('agents find both trees and use their selection and checked actions to update application state', async () => {
  render(<TreeDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed'); for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  expect(entries.map((entry) => entry.label)).toEqual(expect.arrayContaining(['Project files', 'Follow topics']));
  const fileTree = entries.find((entry) => entry.label === 'Project files'); const packageItem = fileTree?.items?.find((item) => item.label === 'package.json'); expect(packageItem).toBeTruthy();
  const topicTree = entries.find((entry) => entry.label === 'Follow topics'); const checks = ['React', 'Accessibility'].map((label) => topicTree?.items?.find((item) => item.label === label)?.value); expect(checks.every(Boolean)).toBe(true);
  const selected = await agent.act({ steps: [{ ref: 'Project files', action: 'setValue', args: [packageItem!.value] }] }); expect(selected.ok, selected.error?.message).toBe(true); expect(screen.getByRole('status', { name: 'Selected file' }).textContent).toBe('Selected: package.json');
  const checked = await agent.act({ steps: [{ ref: 'Follow topics', action: 'setChecked', args: [checks] }] }); expect(checked.ok, checked.error?.message).toBe(true); expect(screen.getByRole('status', { name: 'Followed topics' }).textContent).toBe('2 topics selected');
});
