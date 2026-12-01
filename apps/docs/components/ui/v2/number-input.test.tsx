import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import NumberInputDemo from '@/components/demos/v2/number-input-demo';
import * as NumberInput from '@/components/ui/v2/number-input';

const agent = createAgent();

const quantityInput = () => screen.findByRole<HTMLInputElement>('spinbutton', { name: 'Quantity' });

function formFor(input: HTMLInputElement) {
  return input.closest('form')!;
}

test('demo fields have names, descriptions, required semantics, and named step buttons', async () => {
  const user = userEvent.setup();
  render(<NumberInputDemo />);
  const quantity = await quantityInput();
  expect(quantity.value).toBe('2');
  expect(quantity.getAttribute('aria-valuemin')).toBe('1');
  expect(quantity.getAttribute('aria-valuemax')).toBe('8');
  expect(quantity.getAttribute('aria-valuenow')).toBe('2');
  expect(quantity.getAttribute('aria-describedby')).toBe(screen.getByText('Choose between 1 and 8 items. Use the arrow keys to step.').id);
  expect(quantity.hasAttribute('aria-disabled')).toBe(false);
  expect(quantity.required).toBe(true);
  expect(screen.getByText('*').getAttribute('aria-hidden')).toBe('true');
  for (const name of ['Decrease quantity', 'Increase quantity', 'Decrease unit price', 'Increase unit price', 'Decrease stock', 'Increase stock']) {
    const button = screen.getByRole<HTMLButtonElement>('button', { name });
    expect(button.getAttribute('aria-controls')).toBeTruthy();
    expect(button.tabIndex).toBe(-1);
    expect(button.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  }
  expect(screen.getByRole('button', { name: 'Increase quantity' }).getAttribute('aria-controls')).toBe(quantity.id);
  await user.click(screen.getByText('Quantity'));
  expect(document.activeElement).toBe(quantity);
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('spinbutton', { name: 'Unit price' }));
});

test('demo step buttons and keyboard directions keep quantity within its bounds and report changes', async () => {
  const user = userEvent.setup();
  render(<NumberInputDemo />);
  const quantity = await quantityInput();
  const decrease = screen.getByRole<HTMLButtonElement>('button', { name: 'Decrease quantity' });
  const increase = screen.getByRole<HTMLButtonElement>('button', { name: 'Increase quantity' });
  await user.click(increase);
  expect(quantity.value).toBe('3');
  expect(quantity.getAttribute('aria-valuenow')).toBe('3');
  expect(screen.getByText('Current quantity: 3')).toBeTruthy();
  await user.click(decrease);
  expect(quantity.value).toBe('2');
  await user.click(quantity);
  await user.keyboard('{ArrowUp}');
  expect(quantity.value).toBe('3');
  await user.keyboard('{ArrowDown}');
  expect(quantity.value).toBe('2');
  await user.keyboard('{End}');
  expect(quantity.value).toBe('8');
  expect(increase.hasAttribute('data-at-bound')).toBe(true);
  expect(increase.disabled).toBe(true);
  await user.click(increase);
  expect(quantity.value).toBe('8');
  await user.click(quantity);
  await user.keyboard('{Home}');
  expect(quantity.value).toBe('1');
  expect(decrease.disabled).toBe(true);
  await user.click(decrease);
  expect(quantity.value).toBe('1');
  await user.click(quantity);
  await user.keyboard('{PageUp}');
  expect(quantity.value).toBe('8');
  await user.keyboard('{PageDown}');
  expect(quantity.value).toBe('1');
  await user.clear(quantity);
  await user.type(quantity, '20');
  await user.keyboard('{Enter}');
  expect(quantity.value).toBe('8');
});

test('prices step by cents, format on commit, and submit the unformatted number', async () => {
  const user = userEvent.setup();
  render(<NumberInputDemo />);
  const price = await screen.findByRole<HTMLInputElement>('spinbutton', { name: 'Unit price' });
  expect(price.value).toBe('$19.99');
  await user.click(screen.getByRole('button', { name: 'Increase unit price' }));
  expect(price.value).toBe('$20.00');
  await user.click(screen.getByRole('button', { name: 'Decrease unit price' }));
  expect(price.value).toBe('$19.99');
  await user.clear(price);
  await user.type(price, '4.5');
  await user.tab();
  expect(price.value).toBe('$4.50');
  expect(new FormData(formFor(price)).get('price')).toBe('4.5');
  await user.click(screen.getByRole('button', { name: 'Save order' }));
  expect(screen.getByRole('status', { name: 'Order result' }).textContent).toBe('Saved 2 items at $4.5 each.');
});

test('required quantity shows a connected error, then saves and resets all editable values', async () => {
  const user = userEvent.setup();
  render(<NumberInputDemo />);
  const quantity = await quantityInput();
  expect(screen.queryByText('Enter a quantity.')).toBeNull();
  await user.clear(quantity);
  expect(quantity.hasAttribute('aria-valuenow')).toBe(false);
  await user.click(screen.getByRole('button', { name: 'Save order' }));
  const error = await screen.findByText('Enter a quantity.');
  expect(quantity.getAttribute('aria-invalid')).toBe('true');
  expect(quantity.getAttribute('aria-describedby')?.split(' ')).toContain(error.id);
  expect(document.activeElement).toBe(quantity);
  expect(screen.getByRole('status', { name: 'Order result' }).textContent).toBe('');
  await user.type(quantity, '4');
  await user.click(screen.getByRole('button', { name: 'Save order' }));
  expect(screen.getByRole('status', { name: 'Order result' }).textContent).toBe('Saved 4 items at $19.99 each.');
  expect(screen.queryByText('Enter a quantity.')).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Increase unit price' }));
  await user.click(screen.getByRole('button', { name: 'Reset order' }));
  await waitFor(() => expect(quantity.value).toBe('2'));
  expect(screen.getByText('Current quantity: 2')).toBeTruthy();
  expect(screen.getByRole<HTMLInputElement>('spinbutton', { name: 'Unit price' }).value).toBe('$19.99');
  expect(screen.getByRole('status', { name: 'Order result' }).textContent).toBe('');
  await user.clear(quantity);
  await user.click(screen.getByRole('button', { name: 'Save order' }));
  await screen.findByText('Enter a quantity.');
  await user.click(screen.getByRole('button', { name: 'Reset order' }));
  await waitFor(() => expect(screen.queryByText('Enter a quantity.')).toBeNull());
});

test('read-only inputs remain focusable and submitted while disabled inputs cannot change or submit', async () => {
  const user = userEvent.setup();
  render(<NumberInputDemo />);
  const seats = await screen.findByRole<HTMLInputElement>('spinbutton', { name: 'Seats included' });
  const stock = screen.getByRole<HTMLInputElement>('spinbutton', { name: 'Available stock' });
  expect(seats.readOnly).toBe(true);
  expect(seats.hasAttribute('data-readonly')).toBe(true);
  await user.click(seats);
  expect(document.activeElement).toBe(seats);
  await user.keyboard('9{ArrowUp}{ArrowDown}');
  expect(seats.value).toBe('5');
  expect(stock.disabled).toBe(true);
  expect(stock.closest('[data-slot="number-input-group"]')?.hasAttribute('data-disabled')).toBe(true);
  await user.click(screen.getByText('Available stock'));
  expect(document.activeElement).not.toBe(stock);
  for (const name of ['Decrease stock', 'Increase stock']) {
    const button = screen.getByRole<HTMLButtonElement>('button', { name });
    expect(button.disabled).toBe(true);
    await user.click(button);
  }
  expect(stock.value).toBe('0');
  const data = new FormData(formFor(seats));
  expect(data.get('seats')).toBe('5');
  expect(data.has('stock')).toBe(false);
});

test('custom parts keep refs, render props, state classes and button children working', async () => {
  const user = userEvent.setup();
  const rootRef = createRef<HTMLDivElement>();
  const groupRef = createRef<HTMLElement>();
  const controlRef = createRef<HTMLInputElement>();
  const incrementRef = createRef<HTMLButtonElement>();
  const decrementRef = createRef<HTMLButtonElement>();
  render(
    <NumberInput.Root ref={rootRef} defaultValue={0} min={0} max={1} className={(state) => 'root-value-' + state.value}>
      <NumberInput.Group render={<section ref={groupRef} />} className={() => 'custom-group'}>
        <NumberInput.Decrement ref={decrementRef} className={(state) => state.atBound ? 'min-bound' : 'can-decrease'}>Less</NumberInput.Decrement>
        <NumberInput.Control ref={controlRef} aria-label="Level" className={() => 'custom-control'} />
        <NumberInput.Increment ref={incrementRef} className={(state) => state.atBound ? 'max-bound' : 'can-increase'} render={(props, state) => <button {...props} title={state.atBound ? 'Maximum reached' : 'Add one'} />}>
          {(state) => state.atBound ? 'Max' : 'More'}
        </NumberInput.Increment>
      </NumberInput.Group>
    </NumberInput.Root>,
  );
  expect(rootRef.current?.classList.contains('root-value-0')).toBe(true);
  expect(groupRef.current?.tagName).toBe('SECTION');
  expect(groupRef.current?.classList.contains('custom-group')).toBe(true);
  expect(controlRef.current).toBe(screen.getByRole('spinbutton', { name: 'Level' }));
  expect(controlRef.current?.classList.contains('custom-control')).toBe(true);
  expect(decrementRef.current?.classList.contains('min-bound')).toBe(true);
  expect(incrementRef.current?.textContent).toBe('More');
  await user.click(screen.getByRole('button', { name: 'Increase value' }));
  expect(rootRef.current?.classList.contains('root-value-1')).toBe(true);
  expect(incrementRef.current?.classList.contains('max-bound')).toBe(true);
  expect(incrementRef.current?.title).toBe('Maximum reached');
  expect(incrementRef.current?.textContent).toBe('Max');
  expect(decrementRef.current?.classList.contains('can-decrease')).toBe(true);
  await user.click(screen.getByRole('button', { name: 'Decrease value' }));
  expect(controlRef.current?.value).toBe('0');
});

test('controlled values and controllers preserve decimal steps, commits, cancellation, and sources', async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  const commit = vi.fn();
  const controller = NumberInput.createNumberInputController();
  function Controlled() {
    const [value, setValue] = useState<number | null>(1.5);
    return (
      <NumberInput.Root value={value} min={0} max={24} step={0.25} smallStep={0.05} largeStep={1} controller={controller}
        onValueChange={(next, details) => { change(next, details); if (next === 24) details.cancel(); else setValue(next); }}
        onValueCommit={commit}>
        <NumberInput.Group><NumberInput.Control aria-label="Hours" /></NumberInput.Group>
      </NumberInput.Root>
    );
  }
  render(<Controlled />);
  const hours = screen.getByRole<HTMLInputElement>('spinbutton', { name: 'Hours' });
  await user.click(hours);
  await user.keyboard('{Shift>}{ArrowUp}{/Shift}');
  expect(hours.value).toBe('2.5');
  await user.keyboard('{Alt>}{ArrowDown}{/Alt}');
  expect(hours.value).toBe('2.45');
  expect(change).toHaveBeenLastCalledWith(2.45, expect.objectContaining({ reason: 'step-key', event: expect.any(KeyboardEvent) }));
  expect(commit).toHaveBeenCalled();
  act(() => { controller.setValue(3); });
  expect(hours.value).toBe('3');
  act(() => { controller.increment(); });
  expect(hours.value).toBe('3.25');
  act(() => { controller.decrement({ large: true }); });
  expect(hours.value).toBe('2.25');
  act(() => { expect(controller.setValue(24)).toBe(false); });
  expect(hours.value).toBe('2.25');
  act(() => { controller.focus(); });
  expect(document.activeElement).toBe(hours);
});

test('numeric ARIA values follow controlled values, bounds, and empty state', () => {
  const fixture = (value: number | null, min?: number, max?: number) => (
    <NumberInput.Root value={value} min={min} max={max} onValueChange={() => {}}>
      {(state) => <NumberInput.Group data-current={state.value ?? 'empty'}><NumberInput.Control aria-label="Adjusted value" /></NumberInput.Group>}
    </NumberInput.Root>
  );
  const { rerender } = render(fixture(2, 0, 5));
  const control = screen.getByRole('spinbutton', { name: 'Adjusted value' });
  expect(control.getAttribute('aria-valuenow')).toBe('2');
  expect(control.getAttribute('aria-valuemin')).toBe('0');
  expect(control.getAttribute('aria-valuemax')).toBe('5');
  rerender(fixture(7, 5, 10));
  expect(control.getAttribute('aria-valuenow')).toBe('7');
  expect(control.getAttribute('aria-valuemin')).toBe('5');
  expect(control.getAttribute('aria-valuemax')).toBe('10');
  expect(control.parentElement?.getAttribute('data-current')).toBe('7');
  rerender(fixture(null));
  expect(control.hasAttribute('aria-valuenow')).toBe(false);
  expect(control.hasAttribute('aria-valuemin')).toBe(false);
  expect(control.hasAttribute('aria-valuemax')).toBe(false);
  expect(control.parentElement?.getAttribute('data-current')).toBe('empty');
});

test('server markup includes the formatted input and plain form value', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(
    <NumberInput.Root name="price" defaultValue={4.5} step={0.01} locale="en-US" required format={{ style: 'currency', currency: 'USD' }}>
      <NumberInput.Group>
        <NumberInput.Decrement />
        <NumberInput.Control aria-label="Price" />
        <NumberInput.Increment />
      </NumberInput.Group>
    </NumberInput.Root>,
  );
  expect(host.querySelector<HTMLInputElement>('[data-slot="number-input-control"]')?.value).toBe('$4.50');
  expect(host.querySelector<HTMLInputElement>('[data-slot="number-input-control"]')?.required).toBe(true);
  expect(host.querySelector<HTMLInputElement>('input[name="price"]')?.value).toBe('4.5');
  expect(host.querySelectorAll('button')).toHaveLength(2);
});

test('an agent can find numeric fields, change editable values, submit, and reset the demo', async () => {
  render(<NumberInputDemo />);
  const quantity = await quantityInput();
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = components.map((entry) => entry.label);
  for (const label of ['Quantity', 'Unit price', 'Seats included', 'Available stock', 'Save order', 'Reset order']) expect(labels).toContain(label);
  expect(components.find((entry) => entry.label === 'Available stock')?.actions).toEqual([]);
  expect(components.find((entry) => entry.label === 'Seats included')?.actions).toEqual([]);
  const result = await agent.act({ steps: [
    { ref: 'Quantity', action: 'setValue', args: [6] },
    { ref: 'Unit price', action: 'setValue', args: [12.5] },
    { ref: 'Save order', action: 'press' },
  ] });
  expect(result).toMatchObject({ ok: true });
  expect(quantity.value).toBe('6');
  expect(screen.getByText('Current quantity: 6')).toBeTruthy();
  expect(screen.getByRole<HTMLInputElement>('spinbutton', { name: 'Unit price' }).value).toBe('$12.50');
  expect(screen.getByRole('status', { name: 'Order result' }).textContent).toBe('Saved 6 items at $12.5 each.');
  expect(await agent.act({ steps: [{ ref: 'Reset order', action: 'press' }] })).toMatchObject({ ok: true });
  expect(quantity.value).toBe('2');
  expect(screen.getByRole('status', { name: 'Order result' }).textContent).toBe('');
});
