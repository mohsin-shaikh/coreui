import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import TimeInputDemo from '@/components/demos/v2/time-input-demo';
import * as TimeInput from '@/components/ui/v2/time-input';

const agent = createAgent();
const group = (name = 'Meeting time') => screen.getByRole('group', { name: new RegExp(name) });
const segment = (type: string, host: HTMLElement = document.body) => host.querySelector<HTMLInputElement>(`input[data-type="${type}"]`)!;
const hidden = () => document.querySelector<HTMLInputElement>('input[name="meeting"]')!;
const saved = () => screen.getByRole('status', { name: 'Saved meeting' }).textContent;

test('demo labels its styled segments, describes both clocks, and focuses the hour from its Field label', async () => {
  const user = userEvent.setup(); render(<TimeInputDemo />);
  const meeting = group(); const precise = group('Precise time');
  expect([...meeting.querySelectorAll('input[data-type]')].map((node) => node.getAttribute('data-type'))).toEqual(['hour', 'minute', 'dayPeriod']);
  expect([...precise.querySelectorAll('input[data-type]')].map((node) => node.getAttribute('data-type'))).toEqual(['hour', 'minute', 'second']);
  expect(segment('hour', meeting).value).toBe('09'); expect(segment('hour', precise).value).toBe('14'); expect(segment('second', precise).value).toBe('15');
  expect(meeting.getAttribute('aria-describedby')?.split(' ').some((id) => document.getElementById(id)?.textContent?.includes('9:00 AM to 5:00 PM'))).toBe(true);
  await user.click(screen.getByText('Meeting time', { selector: '[data-slot="field-label"]' })); expect(document.activeElement).toBe(segment('hour', meeting));
  expect(within(meeting).getByRole('spinbutton', { name: /hour/i })).toBe(segment('hour', meeting));
  expect(segment('hour', meeting).classList.contains('tabular-nums')).toBe(true);
});

test('demo submits a 24-hour form value, resets defaults and result, and supports Enter submission', async () => {
  const user = userEvent.setup(); render(<TimeInputDemo />);
  await user.click(segment('minute', group())); await user.keyboard('{ArrowUp}'); expect(hidden().value).toBe('09:31');
  await user.click(screen.getByRole('button', { name: 'Save meeting' })); expect(saved()).toBe('Saved: 09:31');
  await user.click(screen.getByRole('button', { name: 'Reset time' })); expect(hidden().value).toBe('09:30'); expect(saved()).toBe('No meeting saved.');
  await user.click(segment('minute', group())); await user.keyboard('{ArrowUp}{Enter}'); expect(saved()).toBe('Saved: 09:31');
});

test('partial and required-empty demo times prevent submission, show validation errors, and focus the field', async () => {
  const user = userEvent.setup(); render(<TimeInputDemo />);
  await user.click(segment('minute', group())); await user.keyboard('{Backspace}'); expect(hidden().value).toBe('');
  await user.click(screen.getByRole('button', { name: 'Save meeting' }));
  await waitFor(() => expect(document.querySelector('[data-slot="field-error"]')?.textContent).toBeTruthy());
  expect(group().contains(document.activeElement)).toBe(true); expect(saved()).toBe('No meeting saved.');
  await user.click(screen.getByRole('button', { name: 'Reset time' }));
  for (const type of ['hour', 'minute', 'dayPeriod']) { await user.click(segment(type, group())); await user.keyboard('{Backspace}'); }
  await user.click(screen.getByRole('button', { name: 'Save meeting' }));
  await waitFor(() => expect(document.querySelector('[data-slot="field-error"]')?.textContent).toBeTruthy()); expect(hidden().value).toBe(''); expect(saved()).toBe('No meeting saved.');
});

test('demo min/max reject out-of-hours times while inclusive bounds submit', async () => {
  const user = userEvent.setup(); render(<TimeInputDemo />);
  for (const time of ['08:59', '17:01']) {
    await user.click(segment('hour', group())); await user.paste(time); expect(group().hasAttribute('data-invalid')).toBe(true);
    await user.click(screen.getByRole('button', { name: 'Save meeting' })); expect(saved()).toBe('No meeting saved.'); expect(document.querySelector('[data-slot="field-error"]')?.textContent).toBeTruthy();
  }
  for (const time of ['09:00', '17:00']) {
    await user.click(segment('hour', group())); await user.paste(time); expect(group().hasAttribute('data-invalid')).toBe(false);
    await user.click(screen.getByRole('button', { name: 'Save meeting' })); expect(saved()).toBe('Saved: ' + time);
  }
});

test('typing, paste, arrows, Home/End, clearing, and AM/PM preserve 24-hour values', async () => {
  const user = userEvent.setup(); const controller = TimeInput.createTimeInputController();
  render(<TimeInput.Root aria-label="Keyboard time" locale="en-US" hourCycle={12} controller={controller} />);
  await user.click(segment('hour')); await user.keyboard('230p'); expect(controller.getValue()).toBe('14:30');
  segment('minute').focus(); await user.keyboard('{ArrowUp}'); expect(controller.getValue()).toBe('14:31'); await user.keyboard('{ArrowDown}'); expect(controller.getValue()).toBe('14:30');
  await user.keyboard('{ArrowLeft}'); expect(document.activeElement).toBe(segment('hour')); await user.keyboard('{ArrowRight}'); expect(document.activeElement).toBe(segment('minute'));
  await user.keyboard('{Home}'); expect(segment('minute').value).toBe('00'); await user.keyboard('{End}'); expect(segment('minute').value).toBe('59');
  segment('dayPeriod').focus(); await user.keyboard('a'); expect(controller.getValue()).toBe('02:59'); await user.keyboard('p'); expect(controller.getValue()).toBe('14:59');
  await user.click(segment('hour')); await user.paste('16:45'); expect(controller.getValue()).toBe('16:45');
  segment('minute').focus(); await user.keyboard('{Backspace}'); expect(controller.getValue()).toBeNull(); await user.keyboard('{Backspace}'); expect(document.activeElement).toBe(segment('hour'));
});

test('hour and second granularities and midnight/noon values retain their clock semantics', async () => {
  const controller = TimeInput.createTimeInputController();
  const view = render(<TimeInput.Root aria-label="Hour only" locale="en-GB" hourCycle={24} granularity="hour" defaultValue="14:00" controller={controller} />);
  expect(document.querySelectorAll('input[data-slot="time-input-segment"]')).toHaveLength(1); expect(segment('hour').value).toBe('14'); view.unmount();
  render(<TimeInput.Root aria-label="Seconds clock" locale="en-US" hourCycle={12} granularity="second" defaultValue="00:00:15" controller={controller} />);
  expect(segment('hour').value).toBe('12'); expect(segment('dayPeriod').value).toBe('AM'); expect(segment('second').value).toBe('15');
  await act(async () => { controller.setValue('12:00:30'); }); expect(segment('hour').value).toBe('12'); expect(segment('dayPeriod').value).toBe('PM'); expect(segment('second').value).toBe('30');
});

test('disabled fieldsets omit submission and read-only values remain submitted without edits', async () => {
  const user = userEvent.setup(); const view = render(<form><fieldset disabled><TimeInput.Root aria-label="Blocked time" name="blocked" defaultValue="09:30" locale="en-US" /></fieldset><TimeInput.Root aria-label="Fixed time" name="fixed" defaultValue="14:30" locale="en-US" readOnly /></form>);
  expect(group('Blocked time').hasAttribute('data-disabled')).toBe(true); expect(segment('hour', group('Blocked time')).disabled).toBe(true);
  await user.click(segment('minute', group('Fixed time'))); await user.keyboard('{ArrowUp}'); expect(segment('minute', group('Fixed time')).value).toBe('30');
  expect(Object.fromEntries(new FormData(view.container.querySelector('form')!))).toEqual({ fixed: '14:30' });
});

test('controlled controllers preserve callbacks, cancellation, segment focus, and clearing', async () => {
  const controller = TimeInput.createTimeInputController(); const changed = vi.fn();
  function Controlled() { const [value, setValue] = useState<string | null>('09:30'); return <TimeInput.Root aria-label="Managed time" locale="en-GB" controller={controller} value={value} onValueChange={(next, details) => { changed(next, details); if (next === '18:00') details.cancel(); else setValue(next); }} />; }
  render(<Controlled />);
  await act(async () => { expect(controller.setValue('18:00')).toBe(false); }); expect(controller.getValue()).toBe('09:30');
  await act(async () => { controller.setValue('14:45'); }); expect(segment('hour').value).toBe('14'); expect(segment('minute').value).toBe('45');
  await act(async () => { controller.focus('minute'); }); expect(document.activeElement).toBe(segment('minute'));
  await act(async () => { controller.clear(); }); expect(controller.getValue()).toBeNull(); expect(segment('hour').value).toBe(''); expect(changed).toHaveBeenCalled();
});

test('custom segments forward refs, rendering, state classes, and literal children', () => {
  const rootRef = createRef<HTMLDivElement>(); const hourRef = createRef<HTMLInputElement>();
  render(<TimeInput.Root ref={rootRef} render={<section />} className={() => 'custom-root'} locale="en-GB" defaultValue="14:30">{({ segments }) => segments.map((data) => <TimeInput.Segment ref={data.type === 'hour' ? hourRef : undefined} key={data.key} segment={data} render={data.editable ? <input data-custom="true" /> : undefined} className={(state) => 'custom-' + state.type}>{data.editable ? undefined : '·'}</TimeInput.Segment>)}</TimeInput.Root>);
  expect(rootRef.current?.tagName).toBe('SECTION'); expect(rootRef.current?.classList.contains('custom-root')).toBe(true); expect(hourRef.current?.classList.contains('custom-hour')).toBe(true); expect(hourRef.current?.getAttribute('data-custom')).toBe('true');
  expect(rootRef.current?.querySelector('span[data-type="literal"]')?.textContent).toBe('·');
});

test('server markup exposes groups, clock-specific segments, native values, and required state', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<TimeInputDemo />);
  expect(host.querySelectorAll('[data-slot="time-input"]')).toHaveLength(2); expect(host.querySelectorAll('input[data-slot="time-input-segment"]')).toHaveLength(6);
  expect(host.querySelector<HTMLInputElement>('input[name="meeting"]')?.value).toBe('09:30'); expect(host.querySelector<HTMLInputElement>('input[name="precise"]')?.value).toBe('14:30:15');
  expect(host.querySelector('[data-slot="time-input"]')?.hasAttribute('data-required')).toBe(true);
});

test('agents find both times and form actions by name, change values, save, and reset', async () => {
  render(<TimeInputDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  expect(entries.map((entry) => entry.label)).toEqual(expect.arrayContaining(['Meeting time', 'Precise time', 'Save meeting', 'Reset time']));
  const changed = await agent.act({ steps: [{ ref: 'Meeting time', action: 'setValue', args: ['14:45'] }] }); expect(changed.ok, changed.error?.message).toBe(true);
  const submitted = await agent.act({ steps: [{ ref: 'Save meeting', action: 'press' }] }); expect(submitted.ok, submitted.error?.message).toBe(true); expect(saved()).toBe('Saved: 14:45');
  const precise = await agent.act({ steps: [{ ref: 'Precise time', action: 'setValue', args: ['16:45:30'] }] }); expect(precise.ok, precise.error?.message).toBe(true); expect(segment('second', group('Precise time')).value).toBe('30');
  const reset = await agent.act({ steps: [{ ref: 'Reset time', action: 'press' }] }); expect(reset.ok, reset.error?.message).toBe(true); expect(hidden().value).toBe('09:30'); expect(saved()).toBe('No meeting saved.');
});
