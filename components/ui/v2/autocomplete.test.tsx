import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import AutocompleteDemo from '@/components/demos/v2/autocomplete-demo';
import AutocompleteGroupsDemo from '@/components/demos/v2/autocomplete-groups-demo';
import * as Autocomplete from '@/components/ui/v2/autocomplete';

const agent = createAgent();
const input = () => screen.getByRole<HTMLInputElement>('combobox', { name: 'Destination city' });
const button = (name: string) => screen.getByRole<HTMLButtonElement>('button', { name });

function Suggestions() {
  return <Autocomplete.Content><Autocomplete.Empty>No matches.</Autocomplete.Empty><Autocomplete.List>
    <Autocomplete.Item value="Berlin"><Autocomplete.ItemText>Berlin</Autocomplete.ItemText></Autocomplete.Item>
    <Autocomplete.Item value="Bern"><Autocomplete.ItemText>Bern</Autocomplete.ItemText></Autocomplete.Item>
  </Autocomplete.List></Autocomplete.Content>;
}

test('demo inputs have names, native form properties, helper text, and named decorative controls', async () => {
  const user = userEvent.setup();
  render(<AutocompleteDemo />);
  await screen.findByRole('combobox', { name: 'Destination city' });
  expect(input().value).toBe('Berlin');
  expect(input().name).toBe('destination');
  expect(input().required).toBe(true);
  expect(input().getAttribute('aria-autocomplete')).toBe('list');
  expect(input().getAttribute('aria-expanded')).toBe('false');
  expect(input().hasAttribute('aria-disabled')).toBe(false);
  expect(input().getAttribute('aria-describedby')).toBe(screen.getByText('Choose a suggestion or enter another city.').id);
  expect(button('Show cities').type).toBe('button');
  expect(button('Clear destination').type).toBe('button');
  for (const name of ['Show cities', 'Clear destination']) expect(button(name).querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  await user.click(screen.getByText('Destination city', { selector: 'label' }));
  expect(document.activeElement).toBe(input());
  expect(screen.queryByRole('listbox')).toBeNull();
});

test('clear restores input focus, trigger opens choices, disabled choices reject selection, and pointer choice does not submit', async () => {
  const user = userEvent.setup();
  render(<AutocompleteDemo />);
  await user.click(button('Clear destination'));
  expect(input().value).toBe('');
  expect(document.activeElement).toBe(input());
  expect(screen.queryByRole('button', { name: 'Clear destination' })).toBeNull();
  await user.click(button('Show cities'));
  const list = await screen.findByRole('listbox');
  expect(within(list).getAllByRole('option')).toHaveLength(7);
  expect(input().getAttribute('aria-controls')).toBe(list.id);
  const oslo = screen.getByRole('option', { name: 'Oslo' });
  expect(oslo.getAttribute('aria-disabled')).toBe('true');
  await user.click(oslo);
  expect(input().value).toBe('');
  await user.click(screen.getByRole('option', { name: 'Paris' }));
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
  expect(input().value).toBe('Paris');
  expect(document.activeElement).toBe(input());
  expect(screen.getByText('Destination: Paris')).toBeTruthy();
  expect(screen.getByRole('status', { name: 'Destination result' }).textContent).toBe('');
});

test('typing filters and marks matching text while keyboard highlight stays in the input', async () => {
  const user = userEvent.setup();
  render(<AutocompleteDemo />);
  await user.click(button('Clear destination'));
  await user.type(input(), 'ber');
  const list = await screen.findByRole('listbox');
  expect(within(list).getAllByRole('option').map((item) => item.textContent)).toEqual(['Berlin', 'Bern']);
  const berlin = within(list).getByRole('option', { name: 'Berlin' });
  expect(berlin.querySelector('mark')?.textContent).toBe('Ber');
  await user.keyboard('{ArrowDown}');
  expect(input().getAttribute('aria-activedescendant')).toBe(berlin.id);
  expect(berlin.hasAttribute('data-highlighted')).toBe(true);
  expect(document.activeElement).toBe(input());
  await user.keyboard('{ArrowDown}');
  expect(input().getAttribute('aria-activedescendant')).toBe(within(list).getByRole('option', { name: 'Bern' }).id);
  await user.keyboard('{ArrowUp}{Enter}');
  expect(input().value).toBe('Berlin');
  expect(document.activeElement).toBe(input());
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
  expect(screen.getByRole('status', { name: 'Destination result' }).textContent).toBe('');
});

test('unmatched text shows the empty state, Escape preserves it, and free-form text submits', async () => {
  const user = userEvent.setup();
  render(<AutocompleteDemo />);
  await user.click(button('Clear destination'));
  await user.type(input(), 'Tokyo');
  await screen.findByText('No cities found.', { selector: '[data-slot="autocomplete-empty"]' });
  expect(screen.queryAllByRole('option')).toHaveLength(0);
  await user.keyboard('{Escape}');
  expect(input().value).toBe('Tokyo');
  expect(document.activeElement).toBe(input());
  expect(screen.queryByRole('listbox')).toBeNull();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('status', { name: 'Destination result' }).textContent).toBe('Saved destination: Tokyo.');
  expect(new FormData(input().form!).get('destination')).toBe('Tokyo');
});

test('required validation connects an inline error and reset restores the default text and summary', async () => {
  const user = userEvent.setup();
  render(<AutocompleteDemo />);
  await user.click(button('Clear destination'));
  await user.click(button('Save destination'));
  const error = await screen.findByText('Enter a destination.', { selector: '[data-slot="field-error"]' });
  expect(input().getAttribute('aria-invalid')).toBe('true');
  expect(input().getAttribute('aria-describedby')?.split(' ')).toContain(error.id);
  expect(document.activeElement).toBe(input());
  await user.type(input(), 'Lagos');
  await user.keyboard('{Escape}');
  await user.click(button('Save destination'));
  expect(screen.getByRole('status', { name: 'Destination result' }).textContent).toBe('Saved destination: Lagos.');
  expect(new FormData(input().form!).has('managed')).toBe(false);
  await user.click(button('Reset destination'));
  await waitFor(() => expect(input().value).toBe('Berlin'));
  expect(screen.getByText('Destination: Berlin')).toBeTruthy();
  expect(screen.getByRole('status', { name: 'Destination result' }).textContent).toBe('');
  expect(screen.queryByText('Enter a destination.', { selector: '[data-slot="field-error"]' })).toBeNull();
});

test('disabled fields prevent edits and popup presses while read-only text remains focusable and submitted', async () => {
  const user = userEvent.setup();
  const { unmount } = render(<AutocompleteDemo />);
  const managed = screen.getByRole<HTMLInputElement>('combobox', { name: 'Managed destination' });
  expect(managed.disabled).toBe(true);
  expect(button('Show managed cities').disabled).toBe(true);
  expect(screen.queryByRole('button', { name: 'Clear managed destination' })).toBeNull();
  await user.click(button('Show managed cities'));
  expect(managed.value).toBe('London');
  expect(screen.queryByRole('listbox')).toBeNull();
  unmount();
  render(
    <form><Autocomplete.Root name="fixed" readOnly defaultValue="Fixed city">
      <Autocomplete.Label>Read-only destination</Autocomplete.Label>
      <Autocomplete.InputGroup><Autocomplete.Input /><Autocomplete.Clear /></Autocomplete.InputGroup>
      <Suggestions />
    </Autocomplete.Root></form>,
  );
  const fixed = screen.getByRole<HTMLInputElement>('combobox', { name: 'Read-only destination' });
  expect(fixed.readOnly).toBe(true);
  await user.tab();
  expect(document.activeElement).toBe(fixed);
  await user.keyboard('new');
  const clear = screen.queryByRole<HTMLButtonElement>('button', { name: 'Clear value' });
  if (clear) await user.click(clear);
  expect(fixed.value).toBe('Fixed city');
  expect(new FormData(fixed.form!).get('fixed')).toBe('Fixed city');
});

test('controlled text and visibility, cancellation, and controller methods preserve the public API', async () => {
  const controller = Autocomplete.createAutocompleteController();
  const changed = vi.fn();
  function Controlled() {
    const [value, setValue] = useState('Berlin');
    const [open, setOpen] = useState(false);
    return <Autocomplete.Root controller={controller} value={value} open={open} onOpenChange={setOpen}
      onValueChange={(next, details) => { changed(next, details); if (next === 'Blocked') details.cancel(); else setValue(next); }}>
      <Autocomplete.Label>Editing city</Autocomplete.Label><Autocomplete.InputGroup><Autocomplete.Input /></Autocomplete.InputGroup><Suggestions />
    </Autocomplete.Root>;
  }
  render(<Controlled />);
  const field = screen.getByRole<HTMLInputElement>('combobox', { name: 'Editing city' });
  act(() => { expect(controller.setValue('Blocked')).toBe(false); });
  expect(field.value).toBe('Berlin');
  act(() => { controller.setValue('Bern'); });
  expect(field.value).toBe('Bern');
  expect(changed).toHaveBeenLastCalledWith('Bern', expect.objectContaining({ reason: 'imperative' }));
  act(() => { controller.setOpen(true); });
  await screen.findByRole('option', { name: 'Bern' });
  act(() => { controller.highlight('Bern'); controller.focus(); });
  expect(document.activeElement).toBe(field);
  expect(controller.getHighlighted()).toBe('Bern');
  act(() => { controller.clear(); controller.close(); });
  expect(field.value).toBe('');
  expect(controller.isOpen()).toBe(false);
});

test('parts preserve refs, custom elements, state classes, control children, and empty content', async () => {
  const user = userEvent.setup();
  const label = createRef<HTMLLabelElement>();
  const frame = createRef<HTMLDivElement>();
  const field = createRef<HTMLInputElement>();
  const trigger = createRef<HTMLButtonElement>();
  const clear = createRef<HTMLButtonElement>();
  const content = createRef<HTMLElement>();
  const list = createRef<HTMLDivElement>();
  const item = createRef<HTMLElement>();
  const text = createRef<HTMLSpanElement>();
  const empty = createRef<HTMLDivElement>();
  render(
    <Autocomplete.Root defaultValue="Berlin">
      <Autocomplete.Label ref={label} className={() => 'custom-label'}>Custom city</Autocomplete.Label>
      <Autocomplete.InputGroup ref={frame} className="custom-frame">
        <Autocomplete.Input ref={field} className={() => 'custom-input'} />
        <Autocomplete.Clear ref={clear} className={() => 'custom-clear'}>Clear</Autocomplete.Clear>
        <Autocomplete.Trigger ref={trigger} className={(state) => state.open ? 'open-trigger' : 'closed-trigger'}>Open</Autocomplete.Trigger>
      </Autocomplete.InputGroup>
      <Autocomplete.Content render={<aside ref={content} />} className={() => 'custom-content'}>
        <Autocomplete.Empty ref={empty} className={() => 'custom-empty'}>Nothing available.</Autocomplete.Empty>
        <Autocomplete.List ref={list} className={() => 'custom-list'}>
          <Autocomplete.Item value="Berlin" render={<section ref={item} />} className={(state) => state.highlighted ? 'highlighted-item' : 'idle-item'}>
            <Autocomplete.ItemText ref={text} className={() => 'custom-text'}>Berlin</Autocomplete.ItemText>
          </Autocomplete.Item>
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Root>,
  );
  expect(label.current?.classList.contains('custom-label')).toBe(true);
  expect(frame.current?.classList.contains('custom-frame')).toBe(true);
  expect(field.current?.classList.contains('custom-input')).toBe(true);
  expect(trigger.current?.textContent).toBe('Open');
  expect(clear.current?.textContent).toBe('Clear');
  await user.click(button('Show suggestions'));
  expect(trigger.current?.classList.contains('open-trigger')).toBe(true);
  expect(content.current?.tagName).toBe('ASIDE');
  expect(content.current?.classList.contains('custom-content')).toBe(true);
  expect(list.current?.classList.contains('custom-list')).toBe(true);
  expect(item.current?.tagName).toBe('SECTION');
  expect(text.current?.classList.contains('custom-text')).toBe(true);
  await user.click(field.current!);
  await user.keyboard('{ArrowDown}');
  expect(item.current?.classList.contains('highlighted-item')).toBe(true);
  await user.click(button('Clear value'));
  expect(field.current?.value).toBe('');
  await user.type(field.current!, 'Missing');
  await screen.findByText('Nothing available.', { selector: '[data-slot="autocomplete-empty"]' });
  expect(empty.current?.classList.contains('custom-empty')).toBe(true);
});

test('server markup keeps default text, native names, disabled state, and a closed combobox', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(<AutocompleteDemo />);
  const field = host.querySelector<HTMLInputElement>('input[name="destination"]')!;
  const managed = host.querySelector<HTMLInputElement>('input[name="managed"]')!;
  expect(field.value).toBe('Berlin');
  expect(field.required).toBe(true);
  expect(field.getAttribute('role')).toBe('combobox');
  expect(field.getAttribute('aria-expanded')).toBe('false');
  expect(managed.disabled).toBe(true);
  expect(host.querySelector('[role="listbox"]')).toBeNull();
});

test('agents can discover, edit, save, clear, and reset the demo without changing its disabled field', async () => {
  render(<AutocompleteDemo />);
  await screen.findByRole('combobox', { name: 'Destination city' });
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = components.map((entry) => entry.label);
  for (const label of ['Destination city', 'Managed destination', 'Save destination', 'Reset destination']) expect(labels).toContain(label);
  expect(components.find((entry) => entry.label === 'Managed destination')?.actions).toEqual([]);
  expect(await agent.act({ steps: [
    { ref: 'Destination city', action: 'setValue', args: ['Kyoto'] },
    { ref: 'Save destination', action: 'press' },
  ] })).toMatchObject({ ok: true });
  expect(input().value).toBe('Kyoto');
  expect(screen.getByText('Destination: Kyoto')).toBeTruthy();
  expect(screen.getByRole('status', { name: 'Destination result' }).textContent).toBe('Saved destination: Kyoto.');
  expect(await agent.act({ steps: [{ ref: 'Destination city', action: 'clear' }] })).toMatchObject({ ok: true });
  expect(input().value).toBe('');
  expect(await agent.act({ steps: [{ ref: 'Reset destination', action: 'press' }] })).toMatchObject({ ok: true });
  expect(input().value).toBe('Berlin');
  expect(screen.getByRole('status', { name: 'Destination result' }).textContent).toBe('');
});

test('suggestions are grouped and a group with no match hides', async () => {
  const user = userEvent.setup();
  render(<AutocompleteGroupsDemo />);

  await user.click(screen.getByRole('button', { name: 'Show cities' }));
  expect(screen.getByRole('group', { name: 'Europe' })).toBeTruthy();
  expect(screen.getByRole('group', { name: 'Asia' })).toBeTruthy();

  await user.type(screen.getByRole('combobox', { name: 'City' }), 'tok');

  expect(screen.getByRole('option', { name: 'Tokyo' })).toBeTruthy();
  expect(screen.queryByRole('group', { name: 'Europe' })).toBeNull();
});

test('the status part reports how many cities match', async () => {
  const user = userEvent.setup();
  render(<AutocompleteGroupsDemo />);

  await user.type(screen.getByRole('combobox', { name: 'City' }), 'se');

  await waitFor(() => {
    const status = document.querySelector('[data-slot="autocomplete-status"]');
    expect(status?.getAttribute('role')).toBe('status');
    expect(status?.textContent).toBe("1 result");
  }, { timeout: 3000 });
});
