import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';
import WaterfallDemo from '@/components/demos/v2/waterfall-demo';
import * as Waterfall from '@/components/ui/v2/waterfall';

const agent = createAgent();
const data: Waterfall.WaterfallData = [{ value: 'parent', label: 'Request', start: 0, duration: 100, children: [{ value: 'alpha', label: 'Alpha', start: 10, duration: 30 }, { value: 'beta', label: 'Beta', start: 50, duration: 25 }] }, { value: 'finish', label: 'Finish', start: 100, duration: 10 }];
const row = (value: string) => document.querySelector<HTMLElement>(`[data-slot="waterfall-row"][data-test-value="${value}"]`)!;
const span = (name: string) => screen.getByRole('rowheader', { name }).closest<HTMLElement>('[role="row"]')!;
const selected = () => screen.getByRole('status', { name: 'Selected trace span' }).textContent;

test('demo exposes named treegrid, aligned column headers, nested spans, selected timing and one tab stop', () => {
  render(<WaterfallDemo />); const grid = screen.getByRole('treegrid', { name: 'Dashboard request trace' });
  expect(within(grid).getAllByRole('columnheader')).toHaveLength(3); expect(within(grid).getByRole('columnheader', { name: 'Timeline' })).toBeTruthy(); expect(within(grid).getAllByRole('rowheader')).toHaveLength(6);
  expect(span('Database query').getAttribute('aria-level')).toBe('3'); expect(span('Database query').getAttribute('aria-selected')).toBe('true'); expect(span('GET /dashboard').getAttribute('aria-expanded')).toBe('true');
  expect(grid.querySelectorAll('[tabindex="0"]')).toHaveLength(1); expect(selected()).toBe('Database query · starts at 125 ms · lasts 260 ms');
  expect(within(span('Database query')).getByRole('gridcell', { name: 'Starts at 125 ms, lasts 260 ms' })).toBeTruthy();
  for (const name of ['Expand all spans', 'Collapse all spans']) expect(screen.getByRole('button', { name }).hasAttribute('aria-disabled')).toBe(false);
});

test('demo selects spans with pointer, Enter and Space and updates the timing details', async () => {
  const user = userEvent.setup(); render(<WaterfallDemo />);
  await user.click(screen.getByRole('rowheader', { name: 'Render page' })); expect(selected()).toBe('Render page · starts at 680 ms · lasts 230 ms');
  span('Session check').focus(); await user.keyboard('{Enter}'); expect(selected()).toContain('Session check');
  span('Cache write').focus(); await user.keyboard(' '); expect(selected()).toContain('Cache write'); expect(span('Cache write').getAttribute('aria-selected')).toBe('true');
});

test('demo collapse/expand buttons update controlled rows and recover focus from a hidden descendant', async () => {
  const user = userEvent.setup(); render(<WaterfallDemo />); span('Database query').focus();
  await user.click(screen.getByRole('button', { name: 'Collapse all spans' })); expect(screen.getAllByRole('rowheader')).toHaveLength(1); expect(span('GET /dashboard').getAttribute('aria-expanded')).toBe('false');
  await user.click(screen.getByRole('button', { name: 'Expand all spans' })); expect(screen.getAllByRole('rowheader')).toHaveLength(6);
  const branch = span('Load dashboard data'); branch.focus(); await user.keyboard('{ArrowLeft}'); expect(branch.getAttribute('aria-expanded')).toBe('false'); expect(screen.queryByRole('rowheader', { name: 'Database query' })).toBeNull();
  await user.keyboard('{ArrowRight}'); expect(branch.getAttribute('aria-expanded')).toBe('true'); expect(screen.getByRole('rowheader', { name: 'Database query' })).toBeTruthy();
});

test('demo time range controls update the axis, clipping and selection without changing span data', async () => {
  const user = userEvent.setup(); render(<WaterfallDemo />); const before = span('Database query').style.getPropertyValue('--waterfall-start');
  await user.click(screen.getByRole('radio', { name: 'Backend focus' })); expect(span('Database query').style.getPropertyValue('--waterfall-start')).not.toBe(before); expect(span('Render page').style.getPropertyValue('--waterfall-size')).toBe('0%'); expect(selected()).toContain('Database query');
  screen.getByRole('radio', { name: 'Backend focus' }).focus(); await user.keyboard('{ArrowLeft}'); expect(screen.getByRole('radio', { name: 'Full trace' }).getAttribute('aria-checked')).toBe('true'); expect(span('Database query').style.getPropertyValue('--waterfall-start')).toBe(before);
});

test('default data renderer creates styled flat rows, hides collapsed children, and supports row and cell navigation', async () => {
  const user = userEvent.setup(); render(<Waterfall.Root items={data} aria-label="Request timings" defaultExpanded={['parent']} />);
  const first = span('Request'); first.focus(); await user.keyboard('{ArrowDown}'); expect(document.activeElement).toBe(span('Alpha')); await user.keyboard('{ArrowUp}'); expect(document.activeElement).toBe(first);
  await user.keyboard('{ArrowRight}'); expect(document.activeElement?.getAttribute('data-slot')).toBe('waterfall-row-header'); await user.keyboard('{ArrowRight}'); expect(document.activeElement?.getAttribute('data-slot')).toBe('waterfall-bar'); await user.keyboard('{ArrowLeft}{ArrowLeft}'); expect(document.activeElement).toBe(first);
  await user.keyboard('{End}'); expect(document.activeElement).toBe(span('Finish')); await user.keyboard('{Home}'); expect(document.activeElement).toBe(first);
  await user.keyboard('{ArrowLeft}'); expect(screen.queryByRole('rowheader', { name: 'Alpha' })).toBeNull(); expect(first.getAttribute('aria-expanded')).toBe('false');
  await user.keyboard('{ArrowRight}'); expect(screen.getByRole('rowheader', { name: 'Alpha' })).toBeTruthy(); expect(span('Alpha').classList.contains('flex')).toBe(true);
  expect(document.querySelector('[data-slot="waterfall-bar"]')?.className).toContain('before:w-(--waterfall-size)');
});

test('controller selection honors cancellation and reveal/collapse moves focus to visible ancestors', async () => {
  const controller = Waterfall.createWaterfallController(); const changed = vi.fn();
  function Controlled() { const [value, setValue] = useState<string | null>(null); const [expanded, setExpanded] = useState<string[]>([]); return <Waterfall.Root items={data} aria-label="Managed trace" controller={controller} value={value} onValueChange={(next, details) => { changed(next); if (next === 'beta') details.cancel(); else setValue(next); }} expanded={expanded} onExpandedChange={setExpanded} />; }
  render(<Controlled />); await act(async () => { expect(controller.setValue('beta')).toBe(false); }); expect(controller.getValue()).toBeNull();
  await act(async () => { controller.reveal('alpha'); }); await waitFor(() => expect(document.activeElement).toBe(span('Alpha'))); expect(controller.getExpanded()).toContain('parent');
  await act(async () => { controller.setValue('alpha'); }); expect(span('Alpha').getAttribute('aria-selected')).toBe('true'); await act(async () => { controller.collapse('parent'); }); expect(document.activeElement).toBe(span('Request')); expect(changed).toHaveBeenCalled();
});

test('RTL swaps row expansion/cell keys and typing focuses a matching span without selecting it', async () => {
  const user = userEvent.setup(); const controller = Waterfall.createWaterfallController(); render(<div dir="rtl"><Waterfall.Root items={data} controller={controller} aria-label="RTL trace" /></div>);
  const first = span('Request'); first.focus(); await user.keyboard('{ArrowLeft}'); expect(first.getAttribute('aria-expanded')).toBe('true'); await user.keyboard('b'); expect(document.activeElement).toBe(span('Beta')); expect(controller.getValue()).toBeNull();
  await user.keyboard('{ArrowRight}'); expect(document.activeElement).toBe(first); await user.keyboard('{ArrowRight}'); expect(first.getAttribute('aria-expanded')).toBe('false');
});

test('every styled part forwards refs, functional classes/styles, custom rendering and indicator children', () => {
  const root = createRef<HTMLDivElement>(); const header = createRef<HTMLDivElement>(); const column = createRef<HTMLDivElement>(); const axis = createRef<HTMLDivElement>(); const tick = createRef<HTMLSpanElement>(); const mark = createRef<HTMLSpanElement>(); const item = createRef<HTMLDivElement>(); const label = createRef<HTMLDivElement>(); const indicator = createRef<HTMLSpanElement>(); const cell = createRef<HTMLDivElement>(); const bar = createRef<HTMLDivElement>();
  render(<Waterfall.Root ref={root} render={<section />} items={data} aria-label="Custom timings" className={() => 'custom-root'} defaultExpanded={['parent']}><Waterfall.HeaderRow ref={header} className={() => 'custom-header'}><Waterfall.ColumnHeader ref={column} className={() => 'custom-column'}>Name</Waterfall.ColumnHeader><Waterfall.ColumnHeader>Size</Waterfall.ColumnHeader><Waterfall.ColumnHeader aria-label="Custom timeline"><Waterfall.Axis ref={axis} className={() => 'custom-axis'}><Waterfall.Tick ref={tick} time={0} className={() => 'custom-tick'}>{(state) => state.label + ' tick'}</Waterfall.Tick></Waterfall.Axis><Waterfall.Mark ref={mark} time={20} className={() => 'custom-mark'}>Ready</Waterfall.Mark></Waterfall.ColumnHeader></Waterfall.HeaderRow><Waterfall.Row ref={item} value="parent" data-test-value="parent" className={() => 'custom-item'}><Waterfall.RowHeader ref={label} className={() => 'custom-label'}><Waterfall.Indicator ref={indicator} className={() => 'custom-indicator'}>+</Waterfall.Indicator>Request</Waterfall.RowHeader><Waterfall.Cell ref={cell} className={() => 'custom-cell'}>12 kB</Waterfall.Cell><Waterfall.Bar ref={bar} className={() => 'custom-bar'} style={() => ({ color: 'red' })} /></Waterfall.Row></Waterfall.Root>);
  for (const [ref, name] of [[root, 'root'], [header, 'header'], [column, 'column'], [axis, 'axis'], [tick, 'tick'], [mark, 'mark'], [item, 'item'], [label, 'label'], [indicator, 'indicator'], [cell, 'cell'], [bar, 'bar']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(root.current?.tagName).toBe('SECTION'); expect(indicator.current?.textContent).toBe('+'); expect(tick.current?.textContent).toContain('tick'); expect(bar.current?.style.color).toBe('red'); expect(row('parent')).toBe(item.current);
});

test('SSR preserves visible hierarchy, column count, selection, percentages and named marker', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<WaterfallDemo />); expect(host.querySelector('[role="treegrid"]')?.getAttribute('aria-label')).toBe('Dashboard request trace'); expect(host.querySelectorAll('[data-slot="waterfall-row"]')).toHaveLength(6); expect(host.querySelector('[data-slot="waterfall-row"][aria-selected="true"]')?.textContent).toContain('Database query'); expect(host.querySelector('[data-slot="waterfall-mark"]')?.textContent).toBe('Data ready'); expect(host.querySelector('[data-slot="waterfall-row"]')?.getAttribute('style')).toContain('--waterfall-start:0%');
});

test('agents find every named trace control, select from snapshot items and expand/collapse through application state', async () => {
  render(<WaterfallDemo />); const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed'); for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  expect(entries.map((entry) => entry.label)).toEqual(expect.arrayContaining(['Dashboard request trace', 'Trace time range', 'Expand all spans', 'Collapse all spans']));
  const cache = entries.find((entry) => entry.label === 'Dashboard request trace')?.items?.find((item) => item.label === 'Cache write'); expect(cache).toBeTruthy();
  const result = await agent.act({ steps: [{ ref: 'Dashboard request trace', action: 'setValue', args: [cache!.value] }] }); expect(result.ok, result.error?.message).toBe(true); expect(selected()).toContain('Cache write');
  for (const name of ['Collapse all spans', 'Expand all spans']) { const action = await agent.act({ steps: [{ ref: name, action: 'press' }] }); expect(action.ok, action.error?.message).toBe(true); expect(screen.getAllByRole('rowheader')).toHaveLength(name.startsWith('Collapse') ? 1 : 6); }
  const focus = entries.find((entry) => entry.label === 'Trace time range')?.items?.find((item) => item.label === 'Backend focus'); expect(focus).toBeTruthy(); const focused = await agent.act({ steps: [{ ref: 'Trace time range', action: 'setValue', args: [focus!.value] }] }); expect(focused.ok, focused.error?.message).toBe(true); expect(span('Render page').style.getPropertyValue('--waterfall-size')).toBe('0%');
});
