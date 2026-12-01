import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import CalendarDemo from '@/components/demos/v2/calendar-demo';
import * as Calendar from '@/components/ui/v2/calendar';

const agent = createAgent();
const root = (label = 'Appointment date') => document.querySelector<HTMLElement>(`[data-slot="calendar"][aria-label="${label}"]`)!;
const day = (date: string, host: HTMLElement = document.body) => host.querySelector<HTMLElement>(`[data-slot="calendar-day"][data-value="${date}"]`)!;
const currentDate = () => (document.activeElement as HTMLElement)?.getAttribute('data-value');

test('demo exposes named grids, full weekday/date names, one date tab stop, and selection callbacks', async () => {
  const user = userEvent.setup(); render(<CalendarDemo />);
  const appointment = root(); const grid = within(appointment).getByRole('grid', { name: 'December 2026' });
  expect(within(grid).getAllByRole('columnheader').map((node) => node.getAttribute('aria-label'))).toEqual(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);
  expect(within(grid).getByRole('gridcell', { name: 'Wednesday, December 16, 2026' })).toBe(day('2026-12-16', appointment));
  await waitFor(() => expect(appointment.querySelectorAll('[data-slot="calendar-day"][tabindex="0"]')).toHaveLength(1));
  expect(day('2026-12-16', appointment).getAttribute('aria-selected')).toBe('true');
  await user.click(day('2026-12-17', appointment));
  expect(screen.getByRole('status', { name: 'Selected appointment' }).textContent).toBe('Selected: 2026-12-17');
  expect(day('2026-12-16', appointment).getAttribute('aria-selected')).toBe('false');
  expect(day('2026-12-17', appointment).getAttribute('aria-selected')).toBe('true');
});

test('demo navigation respects month bounds and unavailable weekends remain focusable without selecting', async () => {
  const user = userEvent.setup(); render(<CalendarDemo />); const host = root();
  const previous = within(host).getByRole<HTMLButtonElement>('button', { name: 'Previous month' }); const next = within(host).getByRole<HTMLButtonElement>('button', { name: 'Next month' });
  expect(previous.hasAttribute('data-disabled')).toBe(true);
  await user.click(next); expect(within(host).getByRole('grid', { name: 'January 2027' })).toBeTruthy();
  await user.click(next); expect(within(host).getByRole('grid', { name: 'February 2027' })).toBeTruthy();
  expect(next.hasAttribute('data-disabled')).toBe(true);
  await user.click(previous); await user.click(previous);
  const weekend = day('2026-12-19', host); expect(weekend.hasAttribute('data-unavailable')).toBe(true); expect(weekend.getAttribute('aria-disabled')).toBe('true');
  await user.click(weekend); expect(screen.getByRole('status', { name: 'Selected appointment' }).textContent).toBe('Selected: 2026-12-16');
  day('2026-12-18', host).focus(); await user.keyboard('{ArrowRight}'); expect(document.activeElement).toBe(weekend);
  await user.keyboard('{Enter}'); expect(screen.getByRole('status', { name: 'Selected appointment' }).textContent).toBe('Selected: 2026-12-16');
});

test('demo range previews before committing, enforces duration, and cancels unfinished selection', async () => {
  const user = userEvent.setup(); render(<CalendarDemo />); const host = root('Trip dates'); const selected = () => screen.getByRole('status', { name: 'Selected trip' }).textContent;
  expect(within(host).getByRole('grid').getAttribute('aria-multiselectable')).toBe('true');
  expect(day('2026-12-21', host).hasAttribute('data-range-start')).toBe(true); expect(day('2026-12-22', host).hasAttribute('data-range-middle')).toBe(true); expect(day('2026-12-24', host).hasAttribute('data-range-end')).toBe(true);
  await user.click(day('2026-12-10', host)); await user.hover(day('2026-12-14', host));
  expect(day('2026-12-12', host).hasAttribute('data-preview')).toBe(true); expect(selected()).toBe('2026-12-21 → 2026-12-24');
  await user.click(day('2026-12-10', host)); expect(selected()).toBe('2026-12-21 → 2026-12-24');
  await user.click(day('2026-12-24', host)); expect(selected()).toBe('2026-12-21 → 2026-12-24');
  await user.click(day('2026-12-14', host)); expect(selected()).toBe('2026-12-10 → 2026-12-14');
  await user.click(day('2026-12-21', host)); await user.keyboard('{Escape}');
  expect(host.querySelector('[data-preview]')).toBeNull(); expect(selected()).toBe('2026-12-10 → 2026-12-14');
});

test('date arrows, week edges, page keys, Enter, and Space preserve keyboard navigation and selection', async () => {
  const user = userEvent.setup(); const changed = vi.fn();
  render(<Calendar.Root aria-label="Keyboard dates" locale="en-US" weekStartsOn={1} defaultValue="2026-12-16" onValueChange={changed} />);
  day('2026-12-16').focus();
  for (const [key, expected] of [['{ArrowRight}', '2026-12-17'], ['{ArrowLeft}', '2026-12-16'], ['{ArrowDown}', '2026-12-23'], ['{ArrowUp}', '2026-12-16'], ['{Home}', '2026-12-14'], ['{End}', '2026-12-20'], ['{PageDown}', '2027-01-20'], ['{PageUp}', '2026-12-20'], ['{Shift>}{PageDown}{/Shift}', '2027-12-20'], ['{Shift>}{PageUp}{/Shift}', '2026-12-20']]) {
    await user.keyboard(key); expect(currentDate()).toBe(expected);
  }
  await user.keyboard('{Enter}'); expect(changed.mock.calls.at(-1)?.[0]).toBe('2026-12-20');
  await user.keyboard('{ArrowRight} '); expect(changed.mock.calls.at(-1)?.[0]).toBe('2026-12-21');
});

test('multiple selections sort and toggle, while deselectable single dates clear', async () => {
  const user = userEvent.setup(); const controller = Calendar.createCalendarController();
  const view = render(<Calendar.Root locale="en-US" mode="multiple" defaultMonth="2026-12" controller={controller} />);
  await user.click(day('2026-12-18')); await user.click(day('2026-12-10')); expect(controller.getValue()).toEqual(['2026-12-10', '2026-12-18']);
  await user.click(day('2026-12-18')); expect(controller.getValue()).toEqual(['2026-12-10']); view.unmount();
  render(<Calendar.Root locale="en-US" defaultValue="2026-12-16" deselectable controller={controller} />);
  await user.click(day('2026-12-16')); expect(controller.getValue()).toBeNull();
});

test('disabled and read-only states preserve values while read-only permits focus navigation', async () => {
  const user = userEvent.setup(); const changed = vi.fn(); const controller = Calendar.createCalendarController();
  const view = render(<Calendar.Root locale="en-US" defaultValue="2026-12-16" disabled controller={controller} onValueChange={changed} />);
  expect(document.querySelectorAll('[data-slot="calendar-day"][tabindex="0"]')).toHaveLength(0);
  await user.click(day('2026-12-17')); expect(changed).not.toHaveBeenCalled();
  await act(async () => { expect(controller.setValue('2026-12-18')).toBe(false); });
  view.rerender(<Calendar.Root locale="en-US" defaultValue="2026-12-16" readOnly controller={controller} onValueChange={changed} />);
  day('2026-12-16').focus(); await user.keyboard('{ArrowRight}{Enter}'); expect(currentDate()).toBe('2026-12-17'); expect(changed).not.toHaveBeenCalled();
  expect(document.querySelector('[data-slot="calendar"]')?.hasAttribute('data-readonly')).toBe(true);
});

test('two months render styled grids, fixed week rows, outside dates, and page navigation', async () => {
  const user = userEvent.setup();
  render(<Calendar.Root locale="en-US" defaultMonth="2026-12" months={2} pageBy="page" fixedWeeks showOutsideDays today="2026-12-16" />);
  expect(screen.getAllByRole('grid').map((grid) => grid.getAttribute('aria-label'))).toEqual(['December 2026', 'January 2027']);
  for (const grid of screen.getAllByRole('grid')) { expect(grid.querySelectorAll('tbody tr')).toHaveLength(6); expect(grid.classList.contains('table-fixed')).toBe(true); }
  expect(day('2026-12-16').getAttribute('aria-current')).toBe('date'); expect(document.querySelector('[data-outside]')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Next month' })); expect(screen.getAllByRole('grid').map((grid) => grid.getAttribute('aria-label'))).toEqual(['February 2027', 'March 2027']);
});

test('month/year selects, locale labels, and RTL arrows are forwarded to SDK behavior', async () => {
  const user = userEvent.setup();
  const view = render(<Calendar.Root locale="en-US" defaultMonth="2026-12" min="2025-01-01" max="2027-12-31"><Calendar.Header><Calendar.Previous /><Calendar.MonthSelect aria-label="Choose month" /><Calendar.YearSelect aria-label="Choose year" /><Calendar.Next /></Calendar.Header><Calendar.Heading /><Calendar.Grid /></Calendar.Root>);
  await user.selectOptions(screen.getByRole('combobox', { name: 'Choose month' }), '6'); await user.selectOptions(screen.getByRole('combobox', { name: 'Choose year' }), '2025');
  expect(screen.getByRole('grid', { name: 'June 2025' })).toBeTruthy(); view.unmount();
  render(<div dir="rtl"><Calendar.Root locale="en-US" defaultValue="2026-12-16" /></div>);
  day('2026-12-16').focus(); await user.keyboard('{ArrowRight}'); expect(currentDate()).toBe('2026-12-15'); await user.keyboard('{ArrowLeft}'); expect(currentDate()).toBe('2026-12-16');
});

test('controlled callbacks support cancellation and controller changes update the rendered selection and month', async () => {
  const controller = Calendar.createCalendarController(); const changed = vi.fn(); const months = vi.fn();
  function Controlled() { const [value, setValue] = useState<Calendar.CalendarValue>('2026-12-16'); const [month, setMonth] = useState('2026-12'); return <Calendar.Root controller={controller} locale="en-US" value={value} month={month} onValueChange={(next, details) => { changed(next, details); if (next === '2026-12-18') details.cancel(); else setValue(next); }} onMonthChange={(next, details) => { months(next, details); setMonth(next); }} />; }
  render(<Controlled />);
  await act(async () => { expect(controller.setValue('2026-12-18')).toBe(false); }); expect(controller.getValue()).toBe('2026-12-16');
  await act(async () => { controller.setValue('2026-12-17'); }); expect(day('2026-12-17').getAttribute('aria-selected')).toBe('true');
  await act(async () => { controller.setMonth('2027-01'); }); expect(screen.getByRole('grid', { name: 'January 2027' })).toBeTruthy();
  await act(async () => { controller.previous(); }); expect(controller.getMonth()).toBe('2026-12');
  await act(async () => { controller.next(); }); expect(controller.getMonth()).toBe('2027-01');
  await act(async () => { controller.focus('2027-01-12'); }); expect(currentDate()).toBe('2027-01-12'); expect(changed).toHaveBeenCalled(); expect(months).toHaveBeenCalled();
});

test('styled parts forward refs, state classes, custom elements, and day children', () => {
  const calendar = createRef<HTMLDivElement>(); const header = createRef<HTMLDivElement>(); const heading = createRef<HTMLHeadingElement>(); const grid = createRef<HTMLTableElement>(); const weekday = createRef<HTMLTableCellElement>(); const cell = createRef<HTMLTableCellElement>(); const previous = createRef<HTMLButtonElement>(); const next = createRef<HTMLButtonElement>(); const month = createRef<HTMLSelectElement>(); const year = createRef<HTMLSelectElement>(); const weekdays = createRef<HTMLTableSectionElement>(); const weeks = createRef<HTMLTableSectionElement>();
  render(<Calendar.Root ref={calendar} className={() => 'custom-root'} defaultMonth="2026-12" locale="en-US"><Calendar.Header ref={header} className="custom-header"><Calendar.Previous ref={previous} className={() => 'custom-previous'}>Earlier</Calendar.Previous><Calendar.Heading ref={heading} render={<h3 />} className={() => 'custom-heading'} /><Calendar.Next ref={next} className={() => 'custom-next'}>Later</Calendar.Next><Calendar.MonthSelect ref={month} className={() => 'custom-month'} /><Calendar.YearSelect ref={year} className={() => 'custom-year'} /></Calendar.Header><Calendar.Grid ref={grid} className={() => 'custom-grid'}><Calendar.Weekdays ref={weekdays} className="custom-weekdays">{(index) => <Calendar.Weekday ref={index === 0 ? weekday : undefined} index={index} className={() => 'custom-weekday'} />}</Calendar.Weekdays><Calendar.Weeks ref={weeks} className="custom-weeks">{(cellData) => <Calendar.Day ref={cellData.date === '2026-12-16' ? cell : undefined} value={cellData.date} className={(state) => 'custom-day-' + state.date}>{(state) => <span>{state.label}</span>}</Calendar.Day>}</Calendar.Weeks></Calendar.Grid></Calendar.Root>);
  for (const [ref, name] of [[calendar, 'root'], [header, 'header'], [heading, 'heading'], [previous, 'previous'], [next, 'next'], [month, 'month'], [year, 'year'], [grid, 'grid'], [weekday, 'weekday'], [weekdays, 'weekdays'], [weeks, 'weeks']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(heading.current?.tagName).toBe('H3'); expect(cell.current?.classList.contains('custom-day-2026-12-16')).toBe(true); expect(cell.current?.querySelector('span')?.textContent).toBe('16');
});

test('server markup has deterministic starting months, selected dates, weekday headers, and named navigation', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<CalendarDemo />);
  expect(host.querySelectorAll('[role="grid"]')).toHaveLength(2); expect(host.querySelectorAll('[role="columnheader"]')).toHaveLength(14);
  expect(host.querySelectorAll('[data-slot="calendar-day"][data-selected]')).toHaveLength(5);
  expect(host.querySelector('[data-slot="calendar-day"][data-value="2026-12-19"]')?.getAttribute('aria-disabled')).toBe('true');
  expect(host.querySelectorAll('[data-slot="calendar-previous"][aria-label="Previous month"]')).toHaveLength(2);
});

test('agents find both calendars by name and their value actions update application state', async () => {
  render(<CalendarDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  expect(entries.map((entry) => entry.label)).toEqual(expect.arrayContaining(['Appointment date', 'Trip dates']));
  const appointment = await agent.act({ steps: [{ ref: 'Appointment date', action: 'setValue', args: ['2026-12-18'] }] }); expect(appointment.ok, appointment.error?.message).toBe(true);
  expect(screen.getByRole('status', { name: 'Selected appointment' }).textContent).toBe('Selected: 2026-12-18');
  const trip = await agent.act({ steps: [{ ref: 'Trip dates', action: 'setValue', args: [['2026-12-10', '2026-12-14']] }] }); expect(trip.ok, trip.error?.message).toBe(true);
  expect(screen.getByRole('status', { name: 'Selected trip' }).textContent).toBe('2026-12-10 → 2026-12-14');
});
