import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import ListboxDemo from '@/components/demos/v2/listbox-demo';
import * as Listbox from '@/components/ui/v2/listbox';

const agent = createAgent();
const option = (name: string) => screen.getByRole<HTMLElement>('option', { name });
const selected = (name: string) => option(name).getAttribute('aria-selected') === 'true';

test('demo lists are named, described, grouped, and show decorative selected indicators', async () => {
  render(<ListboxDemo />);
  const workspace = await screen.findByRole('listbox', { name: 'Workspace' });
  const topics = screen.getByRole('listbox', { name: 'Notifications' });
  expect(workspace.getAttribute('aria-describedby')).toBe(screen.getByText('Choose a workspace. Press the selected option again to clear it.').id);
  expect(workspace.hasAttribute('aria-disabled')).toBe(false);
  expect(topics.getAttribute('aria-multiselectable')).toBe('true');
  expect(within(workspace).getByRole('group', { name: 'Teams' })).toBeTruthy();
  expect(within(workspace).getByRole('group', { name: 'Personal' })).toBeTruthy();
  expect(within(workspace).getAllByRole('option')).toHaveLength(4);
  expect(selected('Design team')).toBe(true);
  expect(selected('Mentions')).toBe(true);
  expect(option('Design team').querySelector('[data-slot="listbox-item-indicator"]')?.getAttribute('aria-hidden')).toBe('true');
  expect(option('Engineering team').querySelector('[data-slot="listbox-item-indicator"]')).toBeNull();
  expect(workspace.querySelector('[data-slot="listbox-separator"]')?.getAttribute('aria-hidden')).toBe('true');
  expect(option('Operations team').getAttribute('aria-disabled')).toBe('true');
});

test('single selection follows keyboard focus, skips disabled options, supports typeahead, and uses one Tab stop', async () => {
  const user = userEvent.setup();
  render(<ListboxDemo />);
  const workspace = await screen.findByRole('listbox', { name: 'Workspace' });
  await user.tab();
  expect(document.activeElement).toBe(option('Design team'));
  await user.keyboard('{ArrowDown}');
  expect(document.activeElement).toBe(option('Engineering team'));
  expect(selected('Engineering team')).toBe(true);
  await user.keyboard('{ArrowDown}');
  expect(document.activeElement).toBe(option('Personal workspace'));
  await user.keyboard('{ArrowUp}');
  expect(document.activeElement).toBe(option('Engineering team'));
  await user.keyboard('{Home}');
  expect(document.activeElement).toBe(option('Personal workspace'));
  await user.keyboard('{End}');
  expect(document.activeElement).toBe(option('Engineering team'));
  await user.keyboard('d');
  expect(document.activeElement).toBe(option('Design team'));
  expect(selected('Design team')).toBe(true);
  expect(within(workspace).getAllByRole<HTMLElement>('option').filter((item) => item.tabIndex === 0)).toHaveLength(1);
  await user.click(option('Operations team'));
  expect(selected('Operations team')).toBe(false);
  expect(selected('Design team')).toBe(true);
  await user.click(screen.getByText('Workspace', { selector: 'label' }));
  expect(document.activeElement).toBe(option('Operations team'));
  await user.tab();
  expect(document.activeElement).toBe(option('Mentions'));
});

test('multiple selection toggles options, separates focus from selection, and supports ranges and select-all', async () => {
  const user = userEvent.setup();
  render(<ListboxDemo />);
  await screen.findByRole('listbox', { name: 'Notifications' });
  await user.click(option('Comments'));
  expect(selected('Comments')).toBe(true);
  expect(selected('Mentions')).toBe(true);
  await user.click(option('Comments'));
  expect(selected('Comments')).toBe(false);
  await user.click(option('Mentions'));
  expect(selected('Mentions')).toBe(false);
  await user.keyboard('{ArrowDown}');
  expect(document.activeElement).toBe(option('Releases'));
  expect(selected('Releases')).toBe(false);
  await user.keyboard(' ');
  expect(selected('Releases')).toBe(true);
  await user.keyboard('{Enter}');
  expect(selected('Releases')).toBe(false);
  await user.click(option('Comments'));
  await user.keyboard('{Shift>}{ArrowDown}{/Shift}');
  expect(selected('Comments')).toBe(true);
  expect(selected('Mentions')).toBe(true);
  await user.keyboard('{Control>}a{/Control}');
  for (const name of ['Comments', 'Mentions', 'Releases']) expect(selected(name)).toBe(true);
  expect(selected('Billing')).toBe(false);
  await user.keyboard('{Control>}a{/Control}');
  for (const name of ['Comments', 'Mentions', 'Releases']) expect(selected(name)).toBe(false);
});

test('required selection validates, form data contains each selected value, and reset restores defaults and summaries', async () => {
  const user = userEvent.setup();
  render(<ListboxDemo />);
  const workspace = await screen.findByRole('listbox', { name: 'Workspace' });
  await user.click(option('Design team'));
  expect(selected('Design team')).toBe(false);
  await user.click(screen.getByRole('button', { name: 'Save preferences' }));
  const error = await screen.findByText('Choose a workspace.', { selector: '[data-slot="field-error"]' });
  expect(workspace.getAttribute('aria-invalid')).toBe('true');
  expect(workspace.getAttribute('aria-describedby')?.split(' ')).toContain(error.id);
  expect(screen.getByRole('status', { name: 'Preference result' }).textContent).toBe('');
  await user.click(option('Engineering team'));
  await user.click(option('Comments'));
  const form = workspace.closest('form')!;
  expect(new FormData(form).get('workspace')).toBe('engineering');
  expect(new FormData(form).getAll('topics').sort()).toEqual(['comments', 'mentions']);
  await user.click(screen.getByRole('button', { name: 'Save preferences' }));
  expect(screen.getByRole('status', { name: 'Preference result' }).textContent).toBe('Saved Engineering team with 2 topics.');
  await user.click(screen.getByRole('button', { name: 'Reset preferences' }));
  await waitFor(() => expect(selected('Design team')).toBe(true));
  expect(selected('Mentions')).toBe(true);
  expect(selected('Comments')).toBe(false);
  expect(screen.getByText('Design team · 1 topic selected')).toBeTruthy();
  expect(screen.getByRole('status', { name: 'Preference result' }).textContent).toBe('');
  expect(screen.queryByText('Choose a workspace.', { selector: '[data-slot="field-error"]' })).toBeNull();
});

test('read-only lists stay navigable and submitted while disabled lists reject focus and values', async () => {
  const user = userEvent.setup();
  const fixture = (disabled: boolean) => (
    <form><Listbox.Root name="access" aria-label="Access" defaultValue="viewer" readOnly={!disabled} disabled={disabled}>
      <Listbox.Item value="viewer">Viewer</Listbox.Item><Listbox.Item value="editor">Editor</Listbox.Item>
    </Listbox.Root></form>
  );
  const { rerender } = render(fixture(false));
  await user.tab();
  expect(document.activeElement).toBe(option('Viewer'));
  await user.keyboard('{ArrowDown} {Enter}');
  expect(document.activeElement).toBe(option('Editor'));
  expect(selected('Viewer')).toBe(true);
  expect(selected('Editor')).toBe(false);
  const form = screen.getByRole('listbox', { name: 'Access' }).closest('form')!;
  expect(new FormData(form).get('access')).toBe('viewer');
  rerender(fixture(true));
  expect(screen.getByRole('listbox', { name: 'Access' }).hasAttribute('data-disabled')).toBe(true);
  await user.click(option('Editor'));
  expect(selected('Viewer')).toBe(true);
  expect(new FormData(form).has('access')).toBe(false);
  expect(within(form).getAllByRole<HTMLElement>('option').every((item) => item.tabIndex === -1)).toBe(true);
});

test('virtual focus, manual activation, horizontal RTL, and loop settings remain configurable', async () => {
  const user = userEvent.setup();
  render(
    <div dir="rtl"><Listbox.Root aria-label="Layout" orientation="horizontal" virtualFocus activation="manual" defaultValue="compact" loop={false}>
      <Listbox.Item value="compact">Compact</Listbox.Item><Listbox.Item value="wide">Wide</Listbox.Item>
    </Listbox.Root></div>,
  );
  const root = screen.getByRole('listbox', { name: 'Layout' });
  await user.tab();
  expect(document.activeElement).toBe(root);
  expect(root.getAttribute('aria-activedescendant')).toBe(option('Compact').id);
  await user.keyboard('{ArrowLeft}');
  expect(root.getAttribute('aria-activedescendant')).toBe(option('Wide').id);
  expect(selected('Compact')).toBe(true);
  await user.keyboard('{ArrowLeft}');
  expect(root.getAttribute('aria-activedescendant')).toBe(option('Wide').id);
  await user.keyboard(' ');
  expect(selected('Wide')).toBe(true);
  await user.keyboard('{ArrowRight}{Enter}');
  expect(selected('Compact')).toBe(true);
});

test('object values and controllers preserve equality, cancellation, and the submitted identifier', async () => {
  type Person = { id: string; label: string };
  const people: Person[] = [{ id: 'ada', label: 'Ada' }, { id: 'lin', label: 'Lin' }];
  const controller = Listbox.createListboxController<Person>();
  const changed = vi.fn();
  let blocked = true;
  render(
    <form><Listbox.Root<Person> aria-label="Assignee" name="assignee" defaultValue={people[0]} itemToValue={(person) => person.id} isItemEqualToValue={(a, b) => a.id === b.id} controller={controller}
      onValueChange={(value, details) => { changed(value, details); if (blocked) details.cancel(); }}>
      {people.map((person) => <Listbox.Item key={person.id} value={person}>{person.label}</Listbox.Item>)}
    </Listbox.Root></form>,
  );
  act(() => { expect(controller.setValue(people[1])).toBe(false); });
  expect(selected('Ada')).toBe(true);
  blocked = false;
  act(() => { controller.setValue({ id: 'lin', label: 'Lin' }); });
  expect(selected('Lin')).toBe(true);
  expect(changed).toHaveBeenLastCalledWith({ id: 'lin', label: 'Lin' }, expect.objectContaining({ reason: 'imperative' }));
  const form = screen.getByRole('listbox', { name: 'Assignee' }).closest('form')!;
  expect(new FormData(form).get('assignee')).toBe('lin');
  act(() => { controller.highlight(people[0]); controller.focus(); });
  expect(document.activeElement).toBe(option('Ada'));
  act(() => { controller.clear(); });
  expect(controller.getValue()).toBeNull();
});

test('refs, custom elements, state classes, icons, and indicator children preserve option semantics', async () => {
  const user = userEvent.setup();
  const root = createRef<HTMLElement>();
  const group = createRef<HTMLDivElement>();
  const label = createRef<HTMLDivElement>();
  const item = createRef<HTMLElement>();
  const icon = createRef<HTMLSpanElement>();
  const indicator = createRef<HTMLSpanElement>();
  const separator = createRef<HTMLDivElement>();
  render(
    <Listbox.Root aria-label="Custom list" render={<section ref={root} />} className={(state) => state.multiple ? '' : 'single-list'}>
      <Listbox.Group ref={group} className={() => 'custom-group'}>
        <Listbox.GroupLabel ref={label} className={() => 'custom-label'}>Items</Listbox.GroupLabel>
        <Listbox.Item value="next" render={<article ref={item} />} className={(state) => state.selected ? 'selected-item' : 'unselected-item'}>
          <Listbox.Icon ref={icon} mirror className={() => 'custom-icon'}>→</Listbox.Icon>Next
          <Listbox.Indicator ref={indicator} keepMounted className={(state) => state.selected ? 'selected-indicator' : 'empty-indicator'}>{(state) => state.selected ? '✓' : ''}</Listbox.Indicator>
        </Listbox.Item>
      </Listbox.Group>
      <Listbox.Separator ref={separator} className={() => 'custom-separator'} />
    </Listbox.Root>,
  );
  expect(root.current?.tagName).toBe('SECTION');
  expect(root.current?.classList.contains('single-list')).toBe(true);
  expect(group.current?.classList.contains('custom-group')).toBe(true);
  expect(label.current?.classList.contains('custom-label')).toBe(true);
  expect(item.current?.tagName).toBe('ARTICLE');
  expect(item.current?.classList.contains('unselected-item')).toBe(true);
  expect(icon.current?.getAttribute('aria-hidden')).toBe('true');
  expect(icon.current?.hasAttribute('data-mirror')).toBe(true);
  expect(indicator.current?.classList.contains('empty-indicator')).toBe(true);
  expect(separator.current?.classList.contains('custom-separator')).toBe(true);
  await user.click(option('Next'));
  expect(item.current?.classList.contains('selected-item')).toBe(true);
  expect(indicator.current?.classList.contains('selected-indicator')).toBe(true);
  expect(indicator.current?.textContent).toBe('✓');
});

test('server markup includes named lists, selected options, and unformatted form entries', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(
    <Listbox.Root multiple name="topics" aria-label="Topics" defaultValue={['comments', 'mentions']}>
      <Listbox.Item value="comments">Comments<Listbox.Indicator /></Listbox.Item>
      <Listbox.Item value="mentions">Mentions<Listbox.Indicator /></Listbox.Item>
    </Listbox.Root>,
  );
  expect(within(host).getByRole('listbox', { name: 'Topics' }).getAttribute('aria-multiselectable')).toBe('true');
  expect(within(host).getAllByRole('option', { selected: true })).toHaveLength(2);
  expect([...host.querySelectorAll<HTMLInputElement>('input[name="topics"]')].map((input) => input.value)).toEqual(['comments', 'mentions']);
});

test('agents can discover choices and update, save, and reset both demo lists', async () => {
  render(<ListboxDemo />);
  await screen.findByRole('listbox', { name: 'Workspace' });
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = components.map((entry) => entry.label);
  for (const label of ['Workspace', 'Notifications', 'Save preferences', 'Reset preferences']) expect(labels).toContain(label);
  const workspace = components.find((entry) => entry.label === 'Workspace')!;
  const notifications = components.find((entry) => entry.label === 'Notifications')!;
  expect(workspace.items?.map((item) => item.label)).toContain('Engineering team');
  expect(notifications.items?.map((item) => item.label)).toEqual(expect.arrayContaining(['Comments', 'Mentions', 'Releases']));
  const team = workspace.items!.find((item) => item.label === 'Engineering team')!.value;
  const topics = notifications.items!.filter((item) => item.label === 'Comments' || item.label === 'Releases').map((item) => item.value);
  expect(await agent.act({ steps: [
    { ref: 'Workspace', action: 'setValue', args: [team] },
    { ref: 'Notifications', action: 'setValue', args: [topics] },
    { ref: 'Save preferences', action: 'press' },
  ] })).toMatchObject({ ok: true });
  expect(selected('Engineering team')).toBe(true);
  expect(selected('Comments')).toBe(true);
  expect(selected('Releases')).toBe(true);
  expect(screen.getByText('Engineering team · 2 topics selected')).toBeTruthy();
  expect(screen.getByRole('status', { name: 'Preference result' }).textContent).toBe('Saved Engineering team with 2 topics.');
  expect(await agent.act({ steps: [{ ref: 'Reset preferences', action: 'press' }] })).toMatchObject({ ok: true });
  expect(selected('Design team')).toBe(true);
  expect(selected('Mentions')).toBe(true);
  expect(screen.getByRole('status', { name: 'Preference result' }).textContent).toBe('');
});
