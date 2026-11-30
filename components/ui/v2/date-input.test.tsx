import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import DateInputDemo from '@/components/demos/v2/date-input-demo';
import * as DateInput from '@/components/ui/v2/date-input';

const agent = createAgent();
const group = (name = 'Appointment date') => screen.getByRole('group', { name: new RegExp(name) });
const segment = (type: string, host: HTMLElement = document.body) => host.querySelector<HTMLInputElement>(`input[data-type="${type}"]`)!;
const hidden = () => document.querySelector<HTMLInputElement>('input[name="appointment"]')!;

test('demo associates labels/descriptions and renders styled segments in each locale and clock format', async () => {
  const user = userEvent.setup(); render(<DateInputDemo />);
  const appointment = group(); const departure = group('Departure date and time');
  expect([...appointment.querySelectorAll('input[data-type]')].map((input) => input.getAttribute('data-type'))).toEqual(['month', 'day', 'year']);
  expect([...departure.querySelectorAll('input[data-type]')].map((input) => input.getAttribute('data-type'))).toEqual(['day', 'month', 'year', 'hour', 'minute']);
  expect(segment('year', appointment).value).toBe('2026'); expect(segment('hour', departure).value).toBe('14');
  expect(appointment.getAttribute('aria-describedby')?.split(' ').some((id) => document.getElementById(id)?.textContent?.includes('Choose a weekday'))).toBe(true);
  await user.click(screen.getByText('Appointment date', { selector: '[data-slot="field-label"]' })); expect(document.activeElement).toBe(segment('month', appointment));
  expect(segment('month', appointment).classList.contains('tabular-nums')).toBe(true);
  expect(within(appointment).getByRole('spinbutton', { name: /month/i })).toBe(segment('month', appointment));
});

test('demo saves the native ISO form value and reset restores the default and clears the saved result', async () => {
  const user = userEvent.setup(); render(<DateInputDemo />);
  await user.click(segment('day', group())); await user.keyboard('{ArrowUp}'); expect(hidden().value).toBe('2026-12-17');
  await user.click(screen.getByRole('button', { name: 'Save appointment' })); expect(screen.getByRole('status', { name: 'Saved appointment' }).textContent).toBe('Saved: 2026-12-17');
  await user.click(screen.getByRole('button', { name: 'Reset date' })); expect(hidden().value).toBe('2026-12-16'); expect(screen.getByRole('status', { name: 'Saved appointment' }).textContent).toBe('No appointment saved.');
  await user.click(segment('day', group())); await user.keyboard('{ArrowUp}{Enter}');
  expect(screen.getByRole('status', { name: 'Saved appointment' }).textContent).toBe('Saved: 2026-12-17');
});

test('demo required and partial values prevent saving, show errors, and focus the input', async () => {
  const user = userEvent.setup(); render(<DateInputDemo />);
  await user.click(segment('day', group())); await user.keyboard('{Backspace}');
  expect(hidden().value).toBe(''); await user.click(screen.getByRole('button', { name: 'Save appointment' }));
  const error = await screen.findByText('Enter a valid date.', { selector: '[data-slot="field-error"]' }); expect(error).toBeTruthy();
  expect(group().contains(document.activeElement)).toBe(true); expect(screen.getByRole('status', { name: 'Saved appointment' }).textContent).toBe('No appointment saved.');
  await user.click(screen.getByRole('button', { name: 'Reset date' }));
  for (const type of ['month', 'day', 'year']) { await user.click(segment(type, group())); await user.keyboard('{Backspace}'); }
  await user.click(screen.getByRole('button', { name: 'Save appointment' }));
  await waitFor(() => expect(document.querySelector('[data-slot="field-error"]')?.textContent).toBeTruthy()); expect(hidden().value).toBe('');
  expect(screen.getByRole('status', { name: 'Saved appointment' }).textContent).toBe('No appointment saved.');
});

test('demo bounds and unavailable dates invalidate the field and block submission', async () => {
  const user = userEvent.setup(); render(<DateInputDemo />);
  for (const date of ['2026-11-30', '2027-03-01', '2026-12-19']) {
    await user.click(segment('month', group())); await user.paste(date);
    expect(group().hasAttribute('data-invalid')).toBe(true);
    await user.click(screen.getByRole('button', { name: 'Save appointment' }));
    expect(screen.getByRole('status', { name: 'Saved appointment' }).textContent).toBe('No appointment saved.');
    expect(document.querySelector('[data-slot="field-error"]')?.textContent).toBeTruthy();
  }
  await user.click(segment('month', group())); await user.paste('2026-12-18'); expect(group().hasAttribute('data-invalid')).toBe(false);
  await user.click(screen.getByRole('button', { name: 'Save appointment' })); expect(screen.getByRole('status', { name: 'Saved appointment' }).textContent).toBe('Saved: 2026-12-18');
});

test('typing, separators, step keys, and segment navigation update complete values', async () => {
  const user = userEvent.setup(); const controller = DateInput.createDateInputController();
  render(<DateInput.Root aria-label="Keyboard date" locale="en-US" controller={controller} />);
  await user.click(segment('month')); await user.keyboard('12/182026'); expect(controller.getValue()).toBe('2026-12-18');
  segment('day').focus(); await user.keyboard('{ArrowUp}'); expect(controller.getValue()).toBe('2026-12-19');
  await user.keyboard('{ArrowDown}'); expect(controller.getValue()).toBe('2026-12-18');
  await user.keyboard('{ArrowLeft}'); expect(document.activeElement).toBe(segment('month'));
  await user.keyboard('{ArrowRight}'); expect(document.activeElement).toBe(segment('day'));
  await user.keyboard('{Home}'); expect(segment('day').value).toBe('01'); await user.keyboard('{End}'); expect(segment('day').value).toBe('31');
  await user.keyboard('{Backspace}'); expect(controller.getValue()).toBeNull(); await user.keyboard('{Backspace}'); expect(document.activeElement).toBe(segment('month'));
});

test('pasting ISO and localized values and changing months handle leap-year day bounds', async () => {
  const user = userEvent.setup(); const controller = DateInput.createDateInputController();
  render(<DateInput.Root aria-label="British date" locale="en-GB" controller={controller} />);
  await user.click(segment('day')); await user.paste('31/01/2028'); expect(controller.getValue()).toBe('2028-01-31');
  segment('month').focus(); await user.keyboard('{ArrowUp}'); expect(controller.getValue()).toBe('2028-02-29');
  await user.click(segment('day')); await user.paste('2027-02-28'); expect(controller.getValue()).toBe('2027-02-28');
});

test('date/time granularity, 12-hour day period, and seconds preserve local date/time values', async () => {
  const user = userEvent.setup(); const controller = DateInput.createDateInputController();
  render(<DateInput.Root aria-label="Timed date" locale="en-US" granularity="second" hourCycle={12} defaultValue="2026-12-18T14:30:15" controller={controller} />);
  expect(segment('hour').value).toBe('02'); expect(segment('second').value).toBe('15');
  segment('dayPeriod').focus(); await user.keyboard('a'); expect(controller.getValue()).toBe('2026-12-18T02:30:15');
  await user.keyboard('p'); expect(controller.getValue()).toBe('2026-12-18T14:30:15');
});

test('disabled fieldsets prevent editing and omit submission, while read-only values remain submitted', async () => {
  const user = userEvent.setup(); const view = render(<form><fieldset disabled><DateInput.Root aria-label="Blocked date" name="blocked" defaultValue="2026-12-16" locale="en-US" /></fieldset><DateInput.Root aria-label="Fixed date" name="fixed" defaultValue="2026-12-18" locale="en-US" readOnly /></form>);
  expect(group('Blocked date').hasAttribute('data-disabled')).toBe(true); expect(segment('month', group('Blocked date')).disabled).toBe(true);
  await user.click(segment('day', group('Fixed date'))); await user.keyboard('{ArrowUp}'); expect(segment('day', group('Fixed date')).value).toBe('18');
  expect(Object.fromEntries(new FormData(view.container.querySelector('form')!))).toEqual({ fixed: '2026-12-18' });
});

test('controlled controllers preserve callbacks, cancellation, focus, and clear', async () => {
  const controller = DateInput.createDateInputController(); const changed = vi.fn();
  function Controlled() { const [value, setValue] = useState<string | null>('2026-12-16'); return <DateInput.Root aria-label="Managed date" locale="en-US" controller={controller} value={value} onValueChange={(next, details) => { changed(next, details); if (next === '2026-12-19') details.cancel(); else setValue(next); }} />; }
  render(<Controlled />);
  await act(async () => { expect(controller.setValue('2026-12-19')).toBe(false); }); expect(controller.getValue()).toBe('2026-12-16');
  await act(async () => { controller.setValue('2026-12-18'); }); expect(segment('day').value).toBe('18');
  await act(async () => { controller.focus('year'); }); expect(document.activeElement).toBe(segment('year'));
  await act(async () => { controller.clear(); }); expect(controller.getValue()).toBeNull(); expect(segment('year').value).toBe(''); expect(changed).toHaveBeenCalled();
});

test('custom segments forward refs, render props, state classes, and literal children', () => {
  const rootRef = createRef<HTMLDivElement>(); const monthRef = createRef<HTMLInputElement>();
  render(<DateInput.Root ref={rootRef} render={<section />} className={() => 'custom-root'} locale="en-US" defaultValue="2026-12-16">{({ segments }) => segments.map((data) => <DateInput.Segment ref={data.type === 'month' ? monthRef : undefined} key={data.key} segment={data} render={data.editable ? <input data-custom="true" /> : undefined} className={(state) => 'custom-' + state.type}>{data.editable ? undefined : '–'}</DateInput.Segment>)}</DateInput.Root>);
  expect(rootRef.current?.tagName).toBe('SECTION'); expect(rootRef.current?.classList.contains('custom-root')).toBe(true); expect(monthRef.current?.classList.contains('custom-month')).toBe(true); expect(monthRef.current?.getAttribute('data-custom')).toBe('true');
  expect([...rootRef.current!.querySelectorAll('span[data-type="literal"]')].every((span) => span.textContent === '–')).toBe(true);
});

test('server markup exposes named groups, ordered segments, native values, and required state', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<DateInputDemo />);
  expect(host.querySelectorAll('[data-slot="date-input"]')).toHaveLength(2);
  expect(host.querySelector<HTMLInputElement>('input[name="appointment"]')?.value).toBe('2026-12-16');
  expect(host.querySelector<HTMLInputElement>('input[name="departure"]')?.value).toBe('2026-12-18T14:30');
  expect(host.querySelector('[data-slot="date-input"]')?.hasAttribute('data-required')).toBe(true);
  expect(host.querySelectorAll('[data-slot="date-input-segment"][data-type="literal"]')).toHaveLength(6);
});

test('agents find date controls and buttons by name and can change and submit the appointment', async () => {
  render(<DateInputDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  expect(entries.map((entry) => entry.label)).toEqual(expect.arrayContaining(['Appointment date', 'Departure date and time', 'Save appointment', 'Reset date']));
  const changed = await agent.act({ steps: [{ ref: 'Appointment date', action: 'setValue', args: ['2026-12-18'] }] }); expect(changed.ok, changed.error?.message).toBe(true);
  const saved = await agent.act({ steps: [{ ref: 'Save appointment', action: 'press' }] }); expect(saved.ok, saved.error?.message).toBe(true);
  expect(screen.getByRole('status', { name: 'Saved appointment' }).textContent).toBe('Saved: 2026-12-18');
  const departure = await agent.act({ steps: [{ ref: 'Departure date and time', action: 'setValue', args: ['2026-12-21T16:45'] }] }); expect(departure.ok, departure.error?.message).toBe(true);
  expect(segment('hour', group('Departure date and time')).value).toBe('16'); expect(segment('minute', group('Departure date and time')).value).toBe('45');
  const reset = await agent.act({ steps: [{ ref: 'Reset date', action: 'press' }] }); expect(reset.ok, reset.error?.message).toBe(true);
  expect(hidden().value).toBe('2026-12-16'); expect(screen.getByRole('status', { name: 'Saved appointment' }).textContent).toBe('No appointment saved.');
});
