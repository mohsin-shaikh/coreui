import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import MeterDemo from '@/components/demos/v2/meter-demo';
import * as Meter from '@/components/ui/v2/meter';

const agent = createAgent();
const reading = (name: string) => screen.getByRole('meter', { name });
const indicator = (root: HTMLElement) => root.querySelector<HTMLElement>('[data-slot="meter-indicator"]')!;
const text = (root: HTMLElement) => root.querySelector('[data-slot="meter-value"]')!;

test('demo meters expose names, ranges, measured values, colors, and formatted labels without progress states', () => {
  render(<MeterDemo />);
  expect(screen.getAllByRole('meter')).toHaveLength(4);
  const expected = [
    ['Storage used', '125', '250', '50%', '125 GB / 250 GB', 'information'],
    ['Battery level', '82', '100', '82%', '82%', 'success'],
    ['API quota', '940', '1000', '94%', '940 / 1,000', 'warning'],
    ['Team seats', '25', '25', '100%', '25 of 25 seats', 'error'],
  ];
  for (const [name, value, max, width, valueText, color] of expected) {
    const root = reading(name);
    expect(root.getAttribute('aria-valuemin')).toBe('0');
    expect(root.getAttribute('aria-valuemax')).toBe(max);
    expect(root.getAttribute('aria-valuenow')).toBe(value);
    expect(indicator(root).style.width).toBe(width);
    expect(text(root).textContent).toBe(valueText);
    expect(text(root).getAttribute('aria-hidden')).toBe('true');
    expect(root.className).toContain('--color-' + color + '-base');
    expect(root.hasAttribute('color')).toBe(false);
    expect(root.hasAttribute('data-indeterminate')).toBe(false);
    expect(root.hasAttribute('aria-disabled')).toBe(false);
  }
  expect(reading('Storage used').getAttribute('aria-valuetext')).toBe('125 of 250 gigabytes used, 50%');
  expect(reading('API quota').getAttribute('aria-valuetext')).toBe('940 of 1,000 requests used');
  expect(screen.queryByRole('progressbar')).toBeNull();
});

test('the demo slider updates the meter through keyboard changes and clamps at both bounds without meter tab stops', async () => {
  const user = userEvent.setup();
  render(<MeterDemo />);
  const slider = screen.getByRole('slider', { name: 'Adjust storage reading' });
  await user.tab();
  expect(document.activeElement).toBe(slider);
  await user.keyboard('{ArrowRight}');
  expect(reading('Storage used').getAttribute('aria-valuenow')).toBe('150');
  expect(text(reading('Storage used')).textContent).toBe('150 GB / 250 GB');
  expect(indicator(reading('Storage used')).style.width).toBe('60%');
  await user.keyboard('{ArrowLeft}{End}{ArrowRight}');
  expect(reading('Storage used').getAttribute('aria-valuenow')).toBe('250');
  expect(indicator(reading('Storage used')).style.width).toBe('100%');
  await user.keyboard('{Home}{ArrowLeft}');
  expect(reading('Storage used').getAttribute('aria-valuenow')).toBe('0');
  expect(indicator(reading('Storage used')).style.width).toBe('0%');
  expect(document.activeElement).toBe(slider);
  expect(screen.getAllByRole('meter').every((root) => root.tabIndex === -1)).toBe(true);
});

test('nonzero bounds and out-of-range values clamp the fill and ARIA while decimal formatting preserves the supplied reading', () => {
  function Bounded({ value }: { value: number }) {
    return <Meter.Root aria-label="Bounded reading" value={value} min={20} max={60} format={{ style: 'decimal' }}><Meter.Value /><Meter.Track><Meter.Indicator /></Meter.Track></Meter.Root>;
  }
  const { rerender } = render(<Bounded value={40} />);
  const root = reading('Bounded reading');
  expect(root.getAttribute('aria-valuemin')).toBe('20');
  expect(root.getAttribute('aria-valuemax')).toBe('60');
  expect(indicator(root).style.width).toBe('50%');
  expect(root.style.getPropertyValue('--meter-value')).toBe('50%');
  expect(text(root).textContent).toBe('40');
  rerender(<Bounded value={90} />);
  expect(root.getAttribute('aria-valuenow')).toBe('60');
  expect(indicator(root).style.width).toBe('100%');
  expect(text(root).textContent).toBe('90');
  rerender(<Bounded value={-10} />);
  expect(root.getAttribute('aria-valuenow')).toBe('20');
  expect(indicator(root).style.width).toBe('0%');
  expect(text(root).textContent).toBe('-10');
});

test('locale, Intl formats, custom value labels, and custom children preserve the visible and accessible readings', () => {
  const { rerender } = render(<Meter.Root value={125.5} max={250} locale="de-DE" format={{ style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 }} aria-label="Localized storage">
    <Meter.Value /><Meter.Track><Meter.Indicator /></Meter.Track>
  </Meter.Root>);
  const root = reading('Localized storage');
  const formatted = new Intl.NumberFormat('de-DE', { style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 }).format(125.5);
  expect(text(root).textContent).toBe(formatted);
  expect(root.getAttribute('aria-valuetext')).toBe(formatted);
  rerender(<Meter.Root value={3} max={12} getValueLabel={(value, details) => `${value} of ${details.max} seats, ${details.formatted}`} aria-label="Localized storage">
    <Meter.Value>{(state) => `Reading ${state.value}: ${state.text}`}</Meter.Value><Meter.Track><Meter.Indicator /></Meter.Track>
  </Meter.Root>);
  expect(text(root).textContent).toBe('Reading 3: 25%');
  expect(root.getAttribute('aria-valuetext')).toBe('3 of 12 seats, 25%');
  expect(text(root).getAttribute('aria-hidden')).toBe('true');
});

test('all styled parts forward refs, render elements, state classes, and custom styles', () => {
  const root = createRef<HTMLElement>(); const label = createRef<HTMLSpanElement>(); const value = createRef<HTMLSpanElement>(); const track = createRef<HTMLDivElement>(); const fill = createRef<HTMLDivElement>();
  const { rerender } = render(<Meter.Root value={30} render={<section ref={root} />} className={(state) => state.percent === 30 ? 'custom-root' : 'changed-root'}>
    <Meter.Label ref={label} className={() => 'custom-label'}>Custom measurement</Meter.Label>
    <Meter.Value ref={value} className={() => 'custom-value'} />
    <Meter.Track ref={track} className={() => 'custom-track'}><Meter.Indicator ref={fill} className={() => 'custom-indicator'} style={{ borderRadius: 4 }} /></Meter.Track>
  </Meter.Root>);
  expect(root.current?.tagName).toBe('SECTION');
  for (const [ref, name] of [[root, 'root'], [label, 'label'], [value, 'value'], [track, 'track'], [fill, 'indicator']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(reading('Custom measurement').getAttribute('aria-labelledby')).toBe(label.current?.id);
  expect(fill.current?.style.width).toBe('30%');
  expect(fill.current?.style.borderRadius).toBe('4px');
  rerender(<Meter.Root value={60} aria-label="Updated measurement" className={(state) => state.percent === 60 ? 'changed-root' : ''}><Meter.Track><Meter.Indicator /></Meter.Track></Meter.Root>);
  expect(reading('Updated measurement').classList.contains('changed-root')).toBe(true);
  expect(indicator(reading('Updated measurement')).style.width).toBe('60%');
});

test('right-to-left layout inherits direction while preserving fill and accessible values', () => {
  render(<div dir="rtl"><Meter.Root value={25}><Meter.Label>RTL measurement</Meter.Label><Meter.Value /><Meter.Track><Meter.Indicator /></Meter.Track></Meter.Root></div>);
  const root = reading('RTL measurement');
  expect(root.closest('[dir]')?.getAttribute('dir')).toBe('rtl');
  expect(root.getAttribute('aria-valuenow')).toBe('25');
  expect(indicator(root).style.width).toBe('25%');
  expect(text(root).textContent).toBe('25%');
});

test('server markup renders named readings with their ranges and fill percentages', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<MeterDemo />);
  const meters = [...host.querySelectorAll<HTMLElement>('[role="meter"]')];
  expect(meters.map((root) => root.getAttribute('aria-valuenow'))).toEqual(['125', '82', '940', '25']);
  expect(meters.map((root) => indicator(root).style.width)).toEqual(['50%', '82%', '94%', '100%']);
  expect(meters.every((root) => Boolean(root.getAttribute('aria-labelledby')))).toBe(true);
  expect(host.querySelectorAll('[data-slot="meter-value"][aria-hidden="true"]')).toHaveLength(4);
});

test('agents read all meters and adjust the storage reading through the named slider', async () => {
  render(<MeterDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = entries.map((entry) => entry.label);
  for (const label of ['Storage used', 'Battery level', 'API quota', 'Team seats', 'Adjust storage reading']) expect(labels).toContain(label);
  for (const entry of entries.filter((entry) => entry.component === 'meter')) expect(entry.actions).toEqual([]);
  const updated = await agent.act({ steps: [{ ref: 'Adjust storage reading', action: 'setValue', args: [200] }] });
  expect(updated.ok, updated.error?.message).toBe(true);
  expect(reading('Storage used').getAttribute('aria-valuenow')).toBe('200');
  expect(text(reading('Storage used')).textContent).toBe('200 GB / 250 GB');
  expect(indicator(reading('Storage used')).style.width).toBe('80%');
  expect(reading('Storage used').getAttribute('aria-valuetext')).toBe('200 of 250 gigabytes used, 80%');
});
