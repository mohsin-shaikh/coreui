import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import DatePickerDemo from '@/components/demos/v2/date-picker-demo';
import * as Calendar from '@/components/ui/v2/calendar';
import * as DatePicker from '@/components/ui/v2/date-picker';

const agent = createAgent();
const due = () => screen.getByRole<HTMLInputElement>('textbox', { name: /Due date/ });
const saved = () => screen.getByRole('status', { name: 'Saved due date' }).textContent;
const day = (date: string, host: HTMLElement) => host.querySelector<HTMLElement>(`[data-slot="calendar-day"][data-value="${date}"]`)!;

test('demo labels fields and hint, opens a styled grid, selects a day, and restores trigger focus', async () => {
  const user = userEvent.setup(); render(<DatePickerDemo />);
  expect(due().value).toBe('12/16/2026');
  const refs = due().getAttribute('aria-describedby')?.split(' ') ?? [];
  expect(refs.some((id) => document.getElementById(id)?.textContent?.includes('MM/DD/YYYY'))).toBe(true);
  expect(refs.some((id) => document.getElementById(id)?.textContent?.includes('Choose a weekday'))).toBe(true);
  const trigger = screen.getByRole('button', { name: 'Choose due date' }); expect(trigger.getAttribute('aria-haspopup')).toBe('dialog');
  await user.click(trigger); const dialog = await screen.findByRole('dialog', { name: 'Choose due date' });
  expect(within(dialog).getByRole('grid', { name: 'December 2026' }).classList.contains('table-fixed')).toBe(true);
  await waitFor(() => expect(document.activeElement).toBe(day('2026-12-16', dialog)));
  await user.click(day('2026-12-17', dialog)); expect(due().value).toBe('12/17/2026');
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull()); expect(document.activeElement).toBe(trigger);
});

test('demo typed dates commit, native forms submit ISO values, and reset restores the default', async () => {
  const user = userEvent.setup(); render(<DatePickerDemo />);
  await user.clear(due()); await user.type(due(), '2026-12-18'); await user.tab(); expect(due().value).toBe('12/18/2026');
  await user.click(screen.getByRole('button', { name: 'Save due date' })); expect(saved()).toBe('Saved: 2026-12-18');
  await user.click(screen.getByRole('button', { name: 'Reset due date' })); expect(due().value).toBe('12/16/2026'); expect(saved()).toBe('No due date saved.');
});

test('required, unparseable, unavailable, and out-of-bounds dates block demo submission', async () => {
  const user = userEvent.setup(); render(<DatePickerDemo />);
  await user.click(screen.getByRole('button', { name: 'Clear due date' })); expect(document.activeElement).toBe(due());
  await user.click(screen.getByRole('button', { name: 'Save due date' })); expect(saved()).toBe('No due date saved.');
  await waitFor(() => expect(document.querySelector('[data-slot="field-error"]')?.textContent).toBeTruthy());
  for (const invalid of ['not a date', '2026-11-30', '2027-03-01', '2026-12-19']) {
    await user.clear(due()); await user.type(due(), invalid); await user.tab(); expect(due().getAttribute('aria-invalid')).toBe('true');
    await user.click(screen.getByRole('button', { name: 'Save due date' })); expect(saved()).toBe('No due date saved.');
  }
  await user.clear(due()); await user.type(due(), '12/18/2026{Enter}'); expect(due().getAttribute('aria-invalid')).not.toBe('true');
});

test('range demo renders two months, stays open after its start, commits its end, and updates application state', async () => {
  const user = userEvent.setup(); render(<DatePickerDemo />);
  await user.click(screen.getByRole('button', { name: 'Choose travel dates' })); const dialog = await screen.findByRole('dialog', { name: 'Choose travel dates' });
  expect(within(dialog).getAllByRole('grid')).toHaveLength(2);
  await user.click(day('2026-12-10', dialog)); expect(screen.getByRole('dialog')).toBeTruthy();
  expect(screen.getByRole('status', { name: 'Selected travel dates' }).textContent).toBe('2026-12-21 → 2026-12-24');
  await user.click(day('2026-12-10', dialog)); expect(screen.getByRole('status', { name: 'Selected travel dates' }).textContent).toBe('2026-12-21 → 2026-12-24');
  await user.click(day('2026-12-31', dialog)); expect(screen.getByRole('status', { name: 'Selected travel dates' }).textContent).toBe('2026-12-21 → 2026-12-24');
  await user.click(day('2026-12-14', dialog));
  expect(screen.getByRole('status', { name: 'Selected travel dates' }).textContent).toBe('2026-12-10 → 2026-12-14');
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Check in' }).value).toBe('10/12/2026');
  expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Check out' }).value).toBe('14/12/2026');
});

test('Alt+Down opens, calendar keys navigate, and Escape returns focus', async () => {
  const user = userEvent.setup(); render(<DatePickerDemo />); due().focus(); await user.keyboard('{Alt>}{ArrowDown}{/Alt}');
  const dialog = await screen.findByRole('dialog', { name: 'Choose due date' });
  await user.keyboard('{ArrowRight}'); expect(document.activeElement).toBe(day('2026-12-17', dialog));
  await user.keyboard('{Escape}'); await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  expect(document.activeElement).toBe(due());
});

test('presets, closeOnSelect false, range form names, and clear retain SDK behavior', async () => {
  const user = userEvent.setup(); const view = render(<form><DatePicker.Root mode="range" locale="en-US" defaultValue={['2026-12-10', '2026-12-14']} startName="start" endName="end" closeOnSelect={false}><DatePicker.Input aria-label="Start" /><DatePicker.Input end aria-label="End" /><DatePicker.Trigger /><DatePicker.Content><Calendar.Grid /><DatePicker.Preset value={['2026-12-21', '2026-12-24']}>Holiday trip</DatePicker.Preset></DatePicker.Content><DatePicker.Clear>Clear trip</DatePicker.Clear></DatePicker.Root></form>);
  await user.click(screen.getByRole('button', { name: /Choose date/ })); await user.click(await screen.findByRole('button', { name: 'Holiday trip' }));
  expect(screen.getByRole('dialog')).toBeTruthy(); expect(Object.fromEntries(new FormData(view.container.querySelector('form')!))).toEqual({ start: '2026-12-21', end: '2026-12-24' });
  await user.keyboard('{Escape}'); await user.click(screen.getByRole('button', { name: 'Clear trip' })); expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Start' }).value).toBe('');
});

test('disabled fieldsets omit values, while read-only inputs refuse edits', async () => {
  const user = userEvent.setup(); const view = render(<form><fieldset disabled><DatePicker.Root locale="en-US" name="blocked" defaultValue="2026-12-16"><DatePicker.Input aria-label="Blocked" /><DatePicker.Trigger /><DatePicker.Content /></DatePicker.Root></fieldset><DatePicker.Root readOnly locale="en-US" name="fixed" defaultValue="2026-12-18"><DatePicker.Input aria-label="Fixed" /><DatePicker.Trigger /><DatePicker.Content /></DatePicker.Root></form>);
  expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Blocked' }).disabled).toBe(true);
  const fixed = screen.getByRole<HTMLInputElement>('textbox', { name: 'Fixed' }); expect(fixed.readOnly).toBe(true); await user.type(fixed, 'junk'); expect(fixed.value).toBe('12/18/2026');
  expect(Object.fromEntries(new FormData(view.container.querySelector('form')!))).toEqual({ fixed: '2026-12-18' });
});

test('controlled controller writes and cancellation preserve state, open callbacks, and focus', async () => {
  const controller = DatePicker.createDatePickerController(); const changed = vi.fn(); const opened = vi.fn();
  function Controlled() { const [value, setValue] = useState<DatePicker.DatePickerValue>('2026-12-16'); const [open, setOpen] = useState(false); return <DatePicker.Root locale="en-US" controller={controller} value={value} onValueChange={(next, details) => { changed(next); if (next === '2026-12-19') details.cancel(); else setValue(next); }} open={open} onOpenChange={(next) => { opened(next); setOpen(next); }}><DatePicker.Input aria-label="Managed date" /><DatePicker.Trigger /><DatePicker.Content /></DatePicker.Root>; }
  render(<Controlled />);
  await act(async () => { expect(controller.setValue('2026-12-19')).toBe(false); }); expect(controller.getValue()).toBe('2026-12-16');
  await act(async () => { controller.setValue('2026-12-18'); }); expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('12/18/2026');
  await act(async () => { controller.setOpen(true); }); expect(screen.getByRole('dialog')).toBeTruthy();
  await act(async () => { controller.focus('2026-12-21'); }); expect((document.activeElement as HTMLElement).dataset.value).toBe('2026-12-21');
  await act(async () => { controller.close(); }); expect(controller.isOpen()).toBe(false);
  await act(async () => { controller.clear(); }); expect(controller.getValue()).toBeNull(); expect(changed).toHaveBeenCalled(); expect(opened).toHaveBeenCalled();
});

test('styled parts forward refs, custom render, state classes, and custom children', () => {
  const root = createRef<HTMLDivElement>(); const group = createRef<HTMLDivElement>(); const input = createRef<HTMLInputElement>(); const trigger = createRef<HTMLButtonElement>(); const hint = createRef<HTMLSpanElement>(); const content = createRef<HTMLDivElement>(); const clear = createRef<HTMLButtonElement>(); const preset = createRef<HTMLButtonElement>();
  render(<DatePicker.Root ref={root} className={() => 'custom-root'} locale="en-US" defaultValue="2026-12-16" defaultOpen><DatePicker.Group ref={group} className="custom-group"><DatePicker.Input ref={input} className={() => 'custom-input'} aria-label="Custom date" /><DatePicker.Trigger ref={trigger} className={() => 'custom-trigger'}>Open</DatePicker.Trigger><DatePicker.Clear ref={clear} className={() => 'custom-clear'}>Clear</DatePicker.Clear></DatePicker.Group><DatePicker.Hint ref={hint} className={() => 'custom-hint'} /><DatePicker.Content ref={content} className={() => 'custom-content'} render={<section />}><Calendar.Grid /><DatePicker.Preset ref={preset} value="2026-12-18" className={() => 'custom-preset'}>Next date</DatePicker.Preset></DatePicker.Content></DatePicker.Root>);
  for (const [ref, name] of [[root, 'root'], [group, 'group'], [input, 'input'], [trigger, 'trigger'], [clear, 'clear'], [hint, 'hint'], [content, 'content'], [preset, 'preset']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(content.current?.tagName).toBe('SECTION'); expect(trigger.current?.textContent).toBe('Open');
});

test('server markup has ISO values and closed, named date controls without mounted calendars', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<DatePickerDemo />);
  expect(host.querySelector('[role="dialog"]')).toBeNull(); expect(host.querySelectorAll('[data-slot="date-picker-input"]')).toHaveLength(3);
  expect(host.querySelector<HTMLInputElement>('[name="due"]')?.value).toBe('2026-12-16'); expect(host.querySelectorAll('[aria-haspopup="dialog"]')).toHaveLength(2);
});

test('agents find both date pickers and can select and save an ISO due date', async () => {
  render(<DatePickerDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  const picker = entries.find((entry) => entry.component === 'date-picker' && entry.label?.includes('Due date')); expect(picker).toBeTruthy();
  expect(entries.map((entry) => entry.label)).toEqual(expect.arrayContaining(['Travel dates', 'Save due date', 'Reset due date']));
  const travel = await agent.act({ steps: [{ ref: 'Travel dates', action: 'setValue', args: [['2026-12-10', '2026-12-14']] }] }); expect(travel.ok, travel.error?.message).toBe(true);
  expect(screen.getByRole('status', { name: 'Selected travel dates' }).textContent).toBe('2026-12-10 → 2026-12-14');
  const result = await agent.act({ steps: [{ ref: picker!.ref, action: 'setValue', args: ['2026-12-18'] }] }); expect(result.ok, result.error?.message).toBe(true);
  const save = await agent.act({ steps: [{ ref: 'Save due date', action: 'press' }] }); expect(save.ok, save.error?.message).toBe(true); expect(saved()).toBe('Saved: 2026-12-18');
});
