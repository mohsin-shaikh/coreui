import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import ComboboxDemo from '@/components/demos/v2/combobox-demo';
import ComboboxGroupsDemo from '@/components/demos/v2/combobox-groups-demo';
import * as Combobox from '@/components/ui/v2/combobox';

const agent = createAgent();
const input = () => screen.getByRole<HTMLInputElement>('combobox', { name: 'Primary framework' });
const comparisons = () => screen.getByRole<HTMLInputElement>('combobox', { name: 'Compare frameworks' });
const button = (name: string) => screen.getByRole<HTMLButtonElement>('button', { name });
const result = () => screen.getByRole('status', { name: 'Framework result' }).textContent;

function Options() {
  return <Combobox.Content><Combobox.Empty>No matches.</Combobox.Empty><Combobox.List>
    <Combobox.Item value="next" label="Next.js"><Combobox.ItemText>Next.js</Combobox.ItemText><Combobox.ItemIndicator /></Combobox.Item>
    <Combobox.Item value="astro" label="Astro"><Combobox.ItemText>Astro</Combobox.ItemText><Combobox.ItemIndicator /></Combobox.Item>
  </Combobox.List></Combobox.Content>;
}

test('demo labels, descriptions, controls, and default submitted values are wired', async () => {
  const user = userEvent.setup();
  render(<ComboboxDemo />);
  expect(input().value).toBe('Next.js');
  expect(input().getAttribute('aria-autocomplete')).toBe('list');
  expect(input().getAttribute('aria-expanded')).toBe('false');
  expect(input().hasAttribute('aria-disabled')).toBe(false);
  expect(input().getAttribute('aria-describedby')).toBe(screen.getByText('Choose a framework from the list.').id);
  const data = new FormData(input().form!);
  expect(data.get('primary')).toBe('next');
  expect(data.getAll('comparison')).toEqual(['astro']);
  expect(data.has('managed')).toBe(false);
  for (const name of ['Show primary options', 'Clear primary choice', 'Show comparison options', 'Clear comparisons', 'Remove Astro']) {
    expect(button(name).type).toBe('button');
    expect(button(name).querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  }
  await user.click(screen.getByText('Primary framework', { selector: 'label' }));
  expect(document.activeElement).toBe(input());
  expect(screen.queryByRole('listbox')).toBeNull();
});

test('trigger and clear expose choices, disabled items reject presses, and selection updates the form and summary', async () => {
  const user = userEvent.setup();
  render(<ComboboxDemo />);
  await user.click(button('Clear primary choice'));
  expect(input().value).toBe('');
  expect(document.activeElement).toBe(input());
  expect(screen.queryByRole('button', { name: 'Clear primary choice' })).toBeNull();
  await user.click(button('Show primary options'));
  const list = await screen.findByRole('listbox');
  expect(within(list).getAllByRole('option')).toHaveLength(5);
  expect(input().getAttribute('aria-controls')).toBe(list.id);
  const disabled = within(list).getByRole('option', { name: 'Remix' });
  expect(disabled.getAttribute('aria-disabled')).toBe('true');
  await user.click(disabled);
  expect(new FormData(input().form!).get('primary')).toBe('');
  await user.click(within(list).getByRole('option', { name: 'SvelteKit' }));
  expect(input().value).toBe('SvelteKit');
  expect(new FormData(input().form!).get('primary')).toBe('sveltekit');
  expect(screen.getByText('Primary: SvelteKit · Compare: Astro')).toBeTruthy();
  expect(document.activeElement).toBe(input());
  expect(result()).toBe('');
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
});

test('keyboard highlight moves both ways, skips disabled options, and Enter selects without submitting', async () => {
  const user = userEvent.setup();
  render(<ComboboxDemo />);
  await user.click(button('Clear primary choice'));
  await user.click(button('Show primary options'));
  await user.click(input());
  const list = await screen.findByRole('listbox');
  const option = (name: string) => within(list).getByRole('option', { name });
  await user.keyboard('{ArrowDown}');
  expect(input().getAttribute('aria-activedescendant')).toBe(option('Next.js').id);
  await user.keyboard('{ArrowDown}{ArrowDown}');
  expect(input().getAttribute('aria-activedescendant')).toBe(option('Astro').id);
  await user.keyboard('{ArrowUp}');
  expect(input().getAttribute('aria-activedescendant')).toBe(option('Nuxt').id);
  expect(option('Nuxt').hasAttribute('data-highlighted')).toBe(true);
  expect(document.activeElement).toBe(input());
  await user.keyboard('{Enter}');
  expect(input().value).toBe('Nuxt');
  expect(new FormData(input().form!).get('primary')).toBe('nuxt');
  expect(result()).toBe('');
  await user.click(button('Show primary options'));
  const selected = await screen.findByRole('option', { name: 'Nuxt' });
  expect(selected.getAttribute('aria-selected')).toBe('true');
  expect(selected.querySelector('[data-slot="combobox-item-indicator"][data-selected] svg')).toBeTruthy();
});

test('search marks matching labels and unmatched query cannot become a selected value', async () => {
  const user = userEvent.setup();
  render(<ComboboxDemo />);
  await user.tripleClick(input());
  await user.keyboard('nu');
  const list = await screen.findByRole('listbox');
  expect(within(list).getAllByRole('option')).toHaveLength(1);
  expect(within(list).getByRole('option', { name: 'Nuxt' }).querySelector('mark')?.textContent).toBe('Nu');
  await user.tripleClick(input());
  await user.keyboard('Unknown');
  await screen.findByText('No frameworks found.', { selector: '[data-slot="combobox-empty"]' });
  expect(screen.queryAllByRole('option')).toHaveLength(0);
  expect(new FormData(input().form!).get('primary')).toBe('next');
  await user.keyboard('{Escape}');
  expect(input().value).toBe('Next.js');
  expect(document.activeElement).toBe(input());
});

test('required selection validates, values submit instead of labels, and reset restores all defaults', async () => {
  const user = userEvent.setup();
  render(<ComboboxDemo />);
  await user.click(button('Clear primary choice'));
  await user.click(button('Save choices'));
  const error = await screen.findByText('Select a primary framework.', { selector: '[data-slot="field-error"]' });
  expect(input().getAttribute('aria-invalid')).toBe('true');
  expect(input().getAttribute('aria-describedby')?.split(' ')).toContain(error.id);
  expect(document.activeElement).toBe(input());
  expect(result()).toBe('');
  await user.type(input(), 'nu');
  await user.keyboard('{ArrowDown}{Enter}');
  await user.click(button('Remove Astro'));
  await user.click(button('Save choices'));
  expect(result()).toBe('Saved: nuxt; compare: none.');
  await user.click(button('Reset choices'));
  await waitFor(() => expect(input().value).toBe('Next.js'));
  expect(button('Remove Astro')).toBeTruthy();
  expect(screen.getByText('Primary: Next.js · Compare: Astro')).toBeTruthy();
  expect(result()).toBe('');
  expect(screen.queryByText('Select a primary framework.', { selector: '[data-slot="field-error"]' })).toBeNull();
});

test('multiple selection toggles options, removes chips with buttons and Backspace, and clears all values', async () => {
  const user = userEvent.setup();
  render(<ComboboxDemo />);
  await user.click(button('Show comparison options'));
  const list = await screen.findByRole('listbox');
  expect(list.getAttribute('aria-multiselectable')).toBe('true');
  await user.click(within(list).getByRole('option', { name: 'Next.js' }));
  expect(screen.getByRole('listbox')).toBe(list);
  expect(new FormData(input().form!).getAll('comparison')).toEqual(['astro', 'next']);
  expect(screen.getByText('Primary: Next.js · Compare: Astro, Next.js')).toBeTruthy();
  expect(button('Remove Next.js')).toBeTruthy();
  await user.click(within(list).getByRole('option', { name: 'Next.js' }));
  expect(screen.queryByRole('button', { name: 'Remove Next.js' })).toBeNull();
  await user.click(within(list).getByRole('option', { name: 'Nuxt' }));
  await user.click(comparisons());
  await user.keyboard('{ArrowLeft}');
  expect((document.activeElement as HTMLElement).getAttribute('data-value')).toBe('nuxt');
  await user.keyboard('{ArrowLeft}');
  expect((document.activeElement as HTMLElement).getAttribute('data-value')).toBe('astro');
  await user.keyboard('{ArrowRight}');
  expect((document.activeElement as HTMLElement).getAttribute('data-value')).toBe('nuxt');
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(comparisons());
  await user.keyboard('{Backspace}');
  expect(screen.queryByRole('button', { name: 'Remove Nuxt' })).toBeNull();
  await user.click(button('Remove Astro'));
  expect(new FormData(input().form!).getAll('comparison')).toEqual([]);
  expect(document.activeElement).toBe(comparisons());
  await user.click(await screen.findByRole('option', { name: 'SvelteKit' }));
  await user.click(button('Clear comparisons'));
  expect(new FormData(input().form!).getAll('comparison')).toEqual([]);
  expect(document.activeElement).toBe(comparisons());
});

test('disabled and read-only fields prevent edits while only the read-only value submits', async () => {
  const user = userEvent.setup();
  const { unmount } = render(<ComboboxDemo />);
  const managed = screen.getByRole<HTMLInputElement>('combobox', { name: 'Managed framework' });
  expect(managed.disabled).toBe(true);
  expect(button('Show managed options').disabled).toBe(true);
  await user.click(button('Show managed options'));
  expect(screen.queryByRole('listbox')).toBeNull();
  expect(managed.value).toBe('Nuxt');
  unmount();
  render(<form><Combobox.Root readOnly name="fixed" defaultValue="next" itemToLabel={() => 'Next.js'}>
    <Combobox.Label>Fixed framework</Combobox.Label><Combobox.InputGroup><Combobox.Input /><Combobox.Trigger /></Combobox.InputGroup><Options />
  </Combobox.Root></form>);
  const fixed = screen.getByRole<HTMLInputElement>('combobox', { name: 'Fixed framework' });
  expect(fixed.readOnly).toBe(true);
  await user.tab();
  expect(document.activeElement).toBe(fixed);
  await user.keyboard('Other{ArrowDown}');
  await user.click(button('Show options'));
  expect(fixed.value).toBe('Next.js');
  expect(screen.queryByRole('listbox')).toBeNull();
  expect(new FormData(fixed.form!).get('fixed')).toBe('next');
});

test('controlled selection, query, and visibility use callbacks and respect cancellation through the controller', async () => {
  const controller = Combobox.createComboboxController();
  const changed = vi.fn();
  function Controlled() {
    const [value, setValue] = useState<string | null>('next');
    const [query, setQuery] = useState('Next.js');
    const [open, setOpen] = useState(false);
    return <Combobox.Root controller={controller} value={value} query={query} open={open} onOpenChange={setOpen} onQueryChange={setQuery}
      onValueChange={(next, details) => { changed(next, details); if (next === 'blocked') details.cancel(); else setValue(next); }}>
      <Combobox.Label>Editing framework</Combobox.Label><Combobox.Input /><Options />
    </Combobox.Root>;
  }
  render(<Controlled />);
  await act(async () => { expect(controller.setValue('blocked')).toBe(false); });
  expect(controller.getValue()).toBe('next');
  await act(async () => { controller.setOpen(true); controller.setQuery('ast'); });
  await screen.findByRole('option', { name: 'Astro' });
  expect(controller.getQuery()).toBe('ast');
  await act(async () => { expect(controller.highlight('astro')).toBe(true); controller.focus(); });
  expect(controller.getHighlighted()).toBe('astro');
  expect(document.activeElement).toBe(screen.getByRole('combobox', { name: 'Editing framework' }));
  await act(async () => { controller.setValue('astro'); });
  expect(controller.getValue()).toBe('astro');
  expect(changed.mock.calls.at(-1)?.[0]).toBe('astro');
  await act(async () => { controller.clear(); controller.close(); });
  expect(controller.getValue()).toBeNull();
  expect(controller.getQuery()).toBe('');
  expect(controller.isOpen()).toBe(false);
});

test('generic object values preserve labels, form serialization, and controller types', async () => {
  const user = userEvent.setup();
  const next = { id: 'next', title: 'Next.js' };
  const astro = { id: 'astro', title: 'Astro' };
  const controller = Combobox.createComboboxController<typeof next>();
  render(<form><Combobox.Root controller={controller} name="object" defaultValue={next} itemToValue={(item) => item.id} itemToLabel={(item) => item.title} isItemEqualToValue={(a, b) => a.id === b.id}>
    <Combobox.Label>Object framework</Combobox.Label><Combobox.Input /><Combobox.Trigger />
    <Combobox.Content><Combobox.List><Combobox.Item value={astro} label="Astro"><Combobox.ItemText>Astro</Combobox.ItemText></Combobox.Item></Combobox.List></Combobox.Content>
  </Combobox.Root></form>);
  const field = screen.getByRole<HTMLInputElement>('combobox', { name: 'Object framework' });
  expect(field.value).toBe('Next.js');
  await user.click(button('Show options'));
  await user.click(await screen.findByRole('option', { name: 'Astro' }));
  expect(field.value).toBe('Astro');
  expect(controller.getValue()).toEqual(astro);
  expect(new FormData(field.form!).get('object')).toBe('astro');
});

test('refs, custom elements, state classes, and custom children reach the styled parts', async () => {
  const user = userEvent.setup();
  const label = createRef<HTMLLabelElement>(); const frame = createRef<HTMLDivElement>(); const field = createRef<HTMLInputElement>();
  const content = createRef<HTMLElement>(); const item = createRef<HTMLElement>(); const indicator = createRef<HTMLSpanElement>();
  const chips = createRef<HTMLDivElement>(); const chip = createRef<HTMLDivElement>(); const remove = createRef<HTMLButtonElement>();
  render(<Combobox.Root multiple defaultValue={['next']} itemToLabel={() => 'Next.js'}>
    <Combobox.Label ref={label} className={() => 'custom-label'}>Custom framework</Combobox.Label>
    <Combobox.InputGroup ref={frame} className="custom-frame">
      <Combobox.Chips ref={chips} className={() => 'custom-chips'}>
        <Combobox.Chip ref={chip} value="next" className={() => 'custom-chip'}>Next.js<Combobox.ChipRemove ref={remove} aria-label="Remove custom chip" className={() => 'custom-remove'}>Delete</Combobox.ChipRemove></Combobox.Chip>
        <Combobox.Input ref={field} className={() => 'custom-input'} />
      </Combobox.Chips>
      <Combobox.Trigger className={(state) => state.open ? 'open-trigger' : 'closed-trigger'}>Open</Combobox.Trigger>
      <Combobox.Clear className={() => 'custom-clear'}>Clear</Combobox.Clear>
    </Combobox.InputGroup>
    <Combobox.Content render={<aside ref={content} />} className={() => 'custom-content'}>
      <Combobox.Empty className={() => 'custom-empty'}>Nothing available.</Combobox.Empty>
      <Combobox.List className={() => 'custom-list'}>
        <Combobox.Item value="next" label="Next.js" render={<section ref={item} />} className={(state) => state.selected ? 'selected-item' : 'idle-item'}>
          <Combobox.ItemText className={() => 'custom-text'}>Next.js</Combobox.ItemText>
          <Combobox.ItemIndicator ref={indicator} className={() => 'custom-indicator'}>Chosen</Combobox.ItemIndicator>
        </Combobox.Item>
      </Combobox.List>
    </Combobox.Content>
  </Combobox.Root>);
  for (const [ref, name] of [[label, 'label'], [frame, 'frame'], [field, 'input'], [chips, 'chips'], [chip, 'chip'], [remove, 'remove']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(remove.current?.textContent).toBe('Delete');
  await user.click(button('Show options'));
  expect(button('Show options').classList.contains('open-trigger')).toBe(true);
  expect(content.current?.tagName).toBe('ASIDE');
  expect(content.current?.classList.contains('custom-content')).toBe(true);
  expect(item.current?.tagName).toBe('SECTION');
  expect(item.current?.classList.contains('selected-item')).toBe(true);
  expect(indicator.current?.classList.contains('custom-indicator')).toBe(true);
  expect(indicator.current?.textContent).toBe('Chosen');
  expect(screen.getByRole('listbox').classList.contains('custom-list')).toBe(true);
  expect(item.current?.querySelector('.custom-text')).toBeTruthy();
  expect(button('Clear selection').textContent).toBe('Clear');
  await user.type(field.current!, 'Missing');
  const empty = await screen.findByText('Nothing available.', { selector: '[data-slot="combobox-empty"]' });
  expect(empty.classList.contains('custom-empty')).toBe(true);
});

test('server markup submits selected values and keeps disabled and closed states', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(<ComboboxDemo />);
  const fields = host.querySelectorAll<HTMLInputElement>('[role="combobox"]');
  expect(fields).toHaveLength(3);
  expect(fields[0].value).toBe('Next.js');
  expect(fields[0].getAttribute('aria-expanded')).toBe('false');
  expect(host.querySelector<HTMLTextAreaElement>('textarea[name="primary"]')?.value).toBe('next');
  expect(host.querySelector<HTMLInputElement>('input[name="comparison"]')?.value).toBe('astro');
  expect(fields[2].disabled).toBe(true);
  expect(host.querySelector('[role="listbox"]')).toBeNull();
});

test('agents discover all fields and buttons, select by label, and update application state before saving and resetting', async () => {
  render(<ComboboxDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = entries.map((entry) => entry.label);
  for (const label of ['Primary framework', 'Compare frameworks', 'Managed framework', 'Save choices', 'Reset choices']) expect(labels).toContain(label);
  expect(entries.find((entry) => entry.label === 'Managed framework')?.actions).toEqual([]);
  const saved = await agent.act({ steps: [
    { ref: 'Primary framework', action: 'setValue', args: ['Nuxt'] },
    { ref: 'Compare frameworks', action: 'setValue', args: [['Next.js', 'SvelteKit']] },
    { ref: 'Save choices', action: 'press' },
  ] });
  expect(saved.ok, saved.error?.message).toBe(true);
  expect(input().value).toBe('Nuxt');
  expect(screen.getByText('Primary: Nuxt · Compare: Next.js, SvelteKit')).toBeTruthy();
  expect(result()).toBe('Saved: nuxt; compare: next, sveltekit.');
  expect(await agent.act({ steps: [{ ref: 'Compare frameworks', action: 'clear' }] })).toMatchObject({ ok: true });
  expect(new FormData(input().form!).getAll('comparison')).toEqual([]);
  expect(await agent.act({ steps: [{ ref: 'Reset choices', action: 'press' }] })).toMatchObject({ ok: true });
  expect(input().value).toBe('Next.js');
  expect(screen.getByText('Primary: Next.js · Compare: Astro')).toBeTruthy();
  expect(result()).toBe('');
});

test('groups are named and filtering hides a group with no match', async () => {
  const user = userEvent.setup();
  render(<ComboboxGroupsDemo />);

  await user.click(screen.getByRole('button', { name: 'Show labels' }));
  expect(screen.getByRole('group', { name: 'Work' })).toBeTruthy();
  expect(screen.getByRole('group', { name: 'Status' })).toBeTruthy();

  await user.type(screen.getByRole('combobox', { name: 'Labels' }), 'blo');

  expect(screen.getByRole('option', { name: 'Blocked' })).toBeTruthy();
  expect(screen.queryByRole('group', { name: 'Work' })).toBeNull();
});

test('select all selects every option and then clears them', async () => {
  const user = userEvent.setup();
  render(<ComboboxGroupsDemo />);

  await user.click(screen.getByRole('button', { name: 'Show labels' }));
  const all = screen.getByRole('option', { name: 'Select all' });

  await user.click(all);
  for (const name of ['Bug', 'Feature', 'Docs', 'Blocked', 'In review']) {
    expect(screen.getByRole('option', { name }).getAttribute('aria-selected')).toBe('true');
  }

  await user.click(screen.getByRole('option', { name: 'Select all' }));
  expect(screen.getByRole('option', { name: 'Bug' }).getAttribute('aria-selected')).toBe('false');
});

test('the create option adds a new label and selects it', async () => {
  const user = userEvent.setup();
  render(<ComboboxGroupsDemo />);

  await user.type(screen.getByRole('combobox', { name: 'Labels' }), 'Design');
  await user.click(await screen.findByRole('option', { name: /Create “Design”/ }));

  expect(await screen.findByRole('button', { name: 'Remove Design' })).toBeTruthy();
});
