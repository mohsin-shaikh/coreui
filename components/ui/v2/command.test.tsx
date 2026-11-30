import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import CommandDemo from '@/components/demos/v2/command-demo';
import * as Command from '@/components/ui/v2/command';
import * as Dialog from '@/components/ui/v2/dialog';

const agent = createAgent();
const input = () => screen.getByRole<HTMLInputElement>('combobox', { name: 'Find a command' });
const item = (name: string) => screen.getByRole('option', { name });
const result = () => screen.getByRole('status', { name: 'Command result' }).textContent;

test('demo names the search, groups, commands, and reset control with decorative icons and shortcut hints', async () => {
  const user = userEvent.setup();
  render(<CommandDemo />);
  const list = screen.getByRole('listbox');
  expect(input().getAttribute('aria-controls')).toBe(list.id);
  expect(input().getAttribute('aria-expanded')).toBe('true');
  expect(input().getAttribute('aria-autocomplete')).toBe('list');
  expect(input().hasAttribute('aria-disabled')).toBe(false);
  expect(document.querySelector('[data-slot="command-empty"]')?.textContent).toBe('');
  expect(document.querySelector('[data-slot="command-empty"]')?.hasAttribute('data-empty')).toBe(false);
  expect(screen.getByRole('group', { name: 'Workspace' })).toBeTruthy();
  expect(screen.getByRole('group', { name: 'Preferences' })).toBeTruthy();
  expect(screen.getAllByRole('option')).toHaveLength(5);
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Reset command menu' }).type).toBe('button');
  expect(item('Create document').hasAttribute('aria-disabled')).toBe(false);
  expect(item('Create document').getAttribute('aria-keyshortcuts')?.toLowerCase()).toContain('shift');
  expect(item('Create document').querySelector('[data-slot="command-shortcut"]')?.textContent).toMatch(/N/i);
  expect(item('Create document').querySelector('[data-slot="command-item-icon"]')?.getAttribute('aria-hidden')).toBe('true');
  for (const option of screen.getAllByRole('option')) expect(option.tabIndex).toBe(-1);
  await user.tab();
  expect(document.activeElement).toBe(input());
});

test('pointer actions report their values, disabled commands cannot run, and reset clears state and restores search focus', async () => {
  const user = userEvent.setup();
  render(<CommandDemo />);
  expect(item('Export workspace').getAttribute('aria-disabled')).toBe('true');
  await user.click(item('Export workspace'));
  expect(result()).toBe('No action run yet.');
  for (const label of ['Create document', 'Open calendar', 'Edit profile']) {
    await user.click(item(label));
    expect(result()).toBe('Ran ' + label + '.');
  }
  await user.type(input(), 'profile');
  expect(screen.getByText('Search: profile')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Reset command menu' }));
  expect(input().value).toBe('');
  expect(screen.getByText('Search: All commands')).toBeTruthy();
  expect(result()).toBe('No action run yet.');
  expect(document.activeElement).toBe(input());
});

test('arrow navigation stays in the search, skips disabled commands, moves both ways, and Enter runs the highlight', async () => {
  const user = userEvent.setup();
  render(<CommandDemo />);
  await user.click(input());
  await waitFor(() => expect(input().getAttribute('aria-activedescendant')).toBe(item('Create document').id));
  await user.keyboard('{ArrowDown}');
  expect(input().getAttribute('aria-activedescendant')).toBe(item('Open calendar').id);
  await user.keyboard('{ArrowDown}');
  expect(input().getAttribute('aria-activedescendant')).toBe(item('Choose appearance').id);
  await user.keyboard('{ArrowUp}{Enter}');
  expect(item('Open calendar').hasAttribute('data-highlighted')).toBe(true);
  expect(result()).toBe('Ran Open calendar.');
  expect(document.activeElement).toBe(input());
});

test('filtering marks matches, keywords find commands, empty state is outside the list, and Escape clears the query', async () => {
  const user = userEvent.setup();
  render(<CommandDemo />);
  await user.type(input(), 'prof');
  expect(screen.getAllByRole('option')).toHaveLength(1);
  expect(item('Edit profile').querySelector('mark')?.textContent).toBe('prof');
  expect(screen.queryByRole('group', { name: 'Workspace' })).toBeNull();
  expect(screen.queryByRole('separator')).toBeNull();
  await user.clear(input());
  await user.type(input(), 'schedule');
  expect(screen.getAllByRole('option')).toHaveLength(1);
  expect(item('Open calendar')).toBeTruthy();
  await user.clear(input());
  await user.type(input(), 'zzzzzz');
  const empty = await screen.findByText('No matching commands.', { selector: '[data-slot="command-empty"]' });
  expect(screen.getByRole('listbox').contains(empty)).toBe(false);
  expect(screen.queryAllByRole('option')).toHaveLength(0);
  await user.keyboard('{Escape}');
  expect(input().value).toBe('');
  expect(screen.getAllByRole('option')).toHaveLength(5);
  expect(document.activeElement).toBe(input());
});

test('nested pages run every appearance choice, Return and Backspace restore the previous query, and reset returns to the first page', async () => {
  const user = userEvent.setup();
  render(<CommandDemo />);
  await user.type(input(), 'appearance');
  await user.keyboard('{Enter}');
  expect(screen.getByText('Appearance options')).toBeTruthy();
  expect(input().value).toBe('');
  expect(screen.queryByRole('option', { name: 'Create document' })).toBeNull();
  for (const label of ['Light appearance', 'Dark appearance', 'System appearance']) {
    await user.click(item(label));
    expect(result()).toBe('Ran ' + label + '.');
  }
  await user.click(item('Return to workspace'));
  expect(input().value).toBe('appearance');
  expect(screen.getByText('Workspace commands')).toBeTruthy();
  await user.click(input());
  await user.keyboard('{Enter}{Backspace}');
  expect(input().value).toBe('appearance');
  expect(screen.getByText('Workspace commands')).toBeTruthy();
  await user.keyboard('{Enter}');
  await user.click(screen.getByRole('button', { name: 'Reset command menu' }));
  expect(screen.getByText('Workspace commands')).toBeTruthy();
  expect(input().value).toBe('');
  expect(document.activeElement).toBe(input());
});

test('Escape clears nested search before returning to the parent and shortcuts run commands even when search hides them', async () => {
  const user = userEvent.setup();
  render(<CommandDemo />);
  await user.click(item('Choose appearance'));
  await user.type(input(), 'dark');
  await user.keyboard('{Escape}');
  expect(input().value).toBe('');
  expect(screen.getByText('Appearance options')).toBeTruthy();
  await user.keyboard('{Escape}');
  expect(screen.getByText('Workspace commands')).toBeTruthy();
  await user.type(input(), 'calendar');
  expect(screen.queryByRole('option', { name: 'Edit profile' })).toBeNull();
  await user.keyboard('{Control>}{Shift>}e{/Shift}{/Control}');
  expect(result()).toBe('Ran Edit profile.');
  await user.keyboard('{Control>}{Shift>}n{/Shift}{/Control}');
  expect(result()).toBe('Ran Create document.');
});

test('controlled highlight, query, and pages use the controller and callbacks, including cancellation', async () => {
  const controller = Command.createCommandController();
  const action = vi.fn();
  const changed = vi.fn();
  function Controlled() {
    const [query, setQuery] = useState(''); const [value, setValue] = useState<string | null>(null); const [pages, setPages] = useState<string[]>([]);
    return <Command.Root controller={controller} query={query} value={value} pages={pages} onQueryChange={(next, details) => { if (next === 'blocked') details.cancel(); else setQuery(next); }} onValueChange={(next, details) => { changed(next, details); setValue(next); }} onPagesChange={setPages} onAction={action}>
      <Command.Input aria-label="Controlled commands" />
      <Command.List><Command.Page><Command.Item value="alpha">Alpha</Command.Item><Command.Item value="beta">Beta</Command.Item></Command.Page>
        <Command.Page value="other"><Command.Item value="gamma">Gamma</Command.Item></Command.Page></Command.List>
    </Command.Root>;
  }
  render(<Controlled />);
  await act(async () => { expect(controller.setQuery('blocked')).toBe(false); });
  expect(controller.getQuery()).toBe('');
  await act(async () => { controller.setQuery('bet'); });
  expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual(['Beta']);
  await act(async () => { controller.setValue('beta'); controller.run(); controller.focus(); });
  expect(controller.getValue()).toBe('beta');
  expect(changed.mock.calls.at(-1)?.[0]).toBe('beta');
  expect(action.mock.calls.at(-1)?.[0]).toBe('beta');
  expect(document.activeElement).toBe(screen.getByRole('combobox', { name: 'Controlled commands' }));
  await act(async () => { controller.push('other'); });
  expect(controller.getPages()).toEqual(['other']);
  expect(item('Gamma')).toBeTruthy();
  await act(async () => { controller.pop(); });
  expect(controller.getPages()).toEqual([]);
  expect(controller.getQuery()).toBe('bet');
});

test('item handlers can cancel an action and pending promises expose busy state without duplicate execution', async () => {
  const user = userEvent.setup();
  const action = vi.fn();
  let complete!: () => void;
  const selected = vi.fn(() => new Promise<void>((resolve) => { complete = resolve; }));
  render(<Command.Root onAction={action}><Command.Input aria-label="Async commands" /><Command.List>
    <Command.Item value="canceled" onSelect={(event) => event.preventDefault()}>Canceled action</Command.Item>
    <Command.Item value="save" onSelect={selected}>Save draft</Command.Item>
  </Command.List></Command.Root>);
  await user.click(item('Canceled action'));
  expect(action).not.toHaveBeenCalled();
  await user.click(item('Save draft'));
  expect(item('Save draft').hasAttribute('data-pending')).toBe(true);
  expect(item('Save draft').getAttribute('aria-busy')).toBe('true');
  expect(item('Save draft').getAttribute('aria-disabled')).toBe('true');
  await user.click(item('Save draft'));
  expect(selected).toHaveBeenCalledTimes(1);
  await act(async () => { complete(); });
  await waitFor(() => expect(item('Save draft').hasAttribute('data-pending')).toBe(false));
  expect(item('Save draft').hasAttribute('aria-disabled')).toBe(false);
  expect(action.mock.calls.at(-1)?.[0]).toBe('save');
});

test('refs, render, state classes, custom empty content, shortcut text, and status reach each styled part', async () => {
  const user = userEvent.setup();
  const root = createRef<HTMLDivElement>(); const group = createRef<HTMLDivElement>(); const heading = createRef<HTMLDivElement>(); const frame = createRef<HTMLDivElement>(); const field = createRef<HTMLInputElement>(); const list = createRef<HTMLDivElement>(); const icon = createRef<HTMLSpanElement>(); const text = createRef<HTMLSpanElement>(); const shortcut = createRef<HTMLSpanElement>(); const separator = createRef<HTMLDivElement>(); const option = createRef<HTMLElement>(); const empty = createRef<HTMLDivElement>(); const status = createRef<HTMLDivElement>();
  render(<Command.Root ref={root} className={() => 'custom-root'}><Command.InputGroup ref={frame} className="custom-frame"><Command.Input ref={field} aria-label="Custom commands" className={() => 'custom-input'} /></Command.InputGroup>
    <Command.Empty ref={empty} className={() => 'custom-empty'}>Nothing available.</Command.Empty>
    <Command.Status ref={status} className={() => 'custom-status'}>{(state) => state.count + ' commands'}</Command.Status>
    <Command.List ref={list} className={() => 'custom-list'}><Command.Group ref={group} className={() => 'custom-group'}><Command.GroupLabel ref={heading} className={() => 'custom-heading'}>Custom group</Command.GroupLabel>
      <Command.Item value="custom" shortcut="mod+j" render={<section ref={option} />} className={(state) => state.highlighted ? 'highlighted-item' : 'idle-item'}>
        <Command.ItemIcon ref={icon} className={() => 'custom-icon'}><svg aria-hidden="true" /></Command.ItemIcon><Command.ItemText ref={text} className={() => 'custom-text'}>Custom action</Command.ItemText><Command.Shortcut ref={shortcut} className={() => 'custom-shortcut'}>{(state) => 'Keys: ' + state.text}</Command.Shortcut>
      </Command.Item>
    </Command.Group><Command.Separator ref={separator} className={() => 'custom-separator'} /><Command.Item value="second">Second action</Command.Item></Command.List>
  </Command.Root>);
  for (const [ref, name] of [[root, 'root'], [frame, 'frame'], [field, 'input'], [list, 'list'], [group, 'group'], [heading, 'heading'], [icon, 'icon'], [text, 'text'], [shortcut, 'shortcut'], [separator, 'separator'], [status, 'status']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(option.current?.tagName).toBe('SECTION');
  await waitFor(() => expect(option.current?.classList.contains('highlighted-item')).toBe(true));
  expect(shortcut.current?.textContent).toMatch(/^Keys: .*J/i);
  expect(status.current?.textContent).toBe('2 commands');
  await user.type(field.current!, 'Missing');
  await screen.findByText('Nothing available.', { selector: '[data-slot="command-empty"]' });
  expect(empty.current?.classList.contains('custom-empty')).toBe(true);
});

test('Command composes with the existing Dialog and returns focus after a command or dismissal', async () => {
  const user = userEvent.setup();
  const action = vi.fn();
  function Palette() {
    const [open, setOpen] = useState(false);
    return <Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger>Open palette</Dialog.Trigger><Dialog.Backdrop /><Dialog.Content>
      <Dialog.Title>Quick actions</Dialog.Title><Command.Root onAction={(value) => { action(value); setOpen(false); }}><Command.Input aria-label="Search palette" /><Command.List><Command.Item value="document">Create note</Command.Item></Command.List></Command.Root>
      <Dialog.Close>Dismiss palette</Dialog.Close>
    </Dialog.Content></Dialog.Root>;
  }
  render(<Palette />);
  const trigger = screen.getByRole('button', { name: 'Open palette' });
  await user.click(trigger);
  const dialog = await screen.findByRole('dialog', { name: 'Quick actions' });
  await waitFor(() => expect(document.activeElement).toBe(within(dialog).getByRole('combobox', { name: 'Search palette' })));
  await user.keyboard('{Enter}');
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  expect(action).toHaveBeenCalledWith('document');
  expect(document.activeElement).toBe(trigger);
  await user.click(trigger);
  await user.click(await screen.findByRole('button', { name: 'Dismiss palette' }));
  await waitFor(() => expect(document.activeElement).toBe(trigger));
  expect(screen.queryByRole('dialog')).toBeNull();
});

test('server markup includes initial groups, disabled commands, and the always-open named search', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(<CommandDemo />);
  const field = host.querySelector<HTMLInputElement>('[role="combobox"]')!;
  expect(field.getAttribute('aria-label')).toBe('Find a command');
  expect(field.getAttribute('aria-expanded')).toBe('true');
  expect(field.getAttribute('aria-controls')).toBe(host.querySelector('[role="listbox"]')?.id);
  expect(host.querySelectorAll('[role="option"]')).toHaveLength(5);
  expect([...host.querySelectorAll('[role="option"]')].find((option) => option.textContent === 'Export workspace')?.getAttribute('aria-disabled')).toBe('true');
  expect(host.querySelector('[data-slot="command-empty"]')?.textContent).toBe('');
  expect(host.querySelector('[data-slot="command-empty"]')?.hasAttribute('data-empty')).toBe(false);
});

test('agents find the menu and reset button, filter and run commands by label, visit pages, and update the application result', async () => {
  render(<CommandDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = entries.map((entry) => entry.label);
  expect(labels).toContain('Workspace actions');
  expect(labels).toContain('Reset command menu');
  const filtered = await agent.act({ steps: [{ ref: 'Workspace actions', action: 'setQuery', args: ['profile'] }] });
  expect(filtered.ok, filtered.error?.message).toBe(true);
  expect(input().value).toBe('profile');
  expect(screen.getByText('Search: profile')).toBeTruthy();
  const ran = await agent.act({ steps: [{ ref: 'Workspace actions', action: 'run', args: ['Edit profile'] }] });
  expect(ran.ok, ran.error?.message).toBe(true);
  expect(result()).toBe('Ran Edit profile.');
  const opened = await agent.act({ steps: [
    { ref: 'Workspace actions', action: 'setQuery', args: [''] },
    { ref: 'Workspace actions', action: 'run', args: ['Choose appearance'] },
  ] });
  expect(opened.ok, opened.error?.message).toBe(true);
  expect(screen.getByText('Appearance options')).toBeTruthy();
  const theme = await agent.act({ steps: [{ ref: 'Workspace actions', action: 'run', args: ['Dark appearance'] }] });
  expect(theme.ok, theme.error?.message).toBe(true);
  expect(result()).toBe('Ran Dark appearance.');
  expect(await agent.act({ steps: [{ ref: 'Reset command menu', action: 'press' }] })).toMatchObject({ ok: true });
  expect(screen.getByText('Workspace commands')).toBeTruthy();
  expect(result()).toBe('No action run yet.');
  expect(input().value).toBe('');
  expect(document.activeElement).toBe(input());
});
