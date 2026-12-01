import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import ColorPickerDemo from '@/components/demos/v2/color-picker-demo';
import * as ColorPicker from '@/components/ui/v2/color-picker';

const agent = createAgent();
const selected = () => screen.getByRole('status', { name: 'Selected brand color' }).textContent;
const text = () => screen.getByRole<HTMLInputElement>('textbox', { name: 'CSS color' });

test('demo names all controls and renders gradients, color variables, preset selection, and an unsupported screen picker', () => {
  render(<ColorPickerDemo />);
  expect(screen.getByRole('group', { name: 'Brand color' })).toBeTruthy();
  for (const name of ['Saturation and brightness', 'Hue', 'Opacity']) expect(screen.getByRole('slider', { name })).toBeTruthy();
  expect(text().value).toBe('#335cff');
  const presets = screen.getAllByRole('option'); expect(presets).toHaveLength(6); expect(screen.getByRole('option', { name: 'Blue' }).getAttribute('aria-selected')).toBe('true');
  const area = document.querySelector<HTMLElement>('[data-slot="color-picker-area"]')!; expect(area.style.getPropertyValue('--color-area-background')).toBeTruthy();
  expect(document.querySelector<HTMLElement>('[data-slot="color-picker-slider"]')?.style.getPropertyValue('--color-slider-background')).toBeTruthy();
  const picker = screen.getByRole<HTMLButtonElement>('button', { name: 'Pick screen color' }); expect(picker.hasAttribute('data-unsupported')).toBe(true); expect(picker.getAttribute('aria-disabled') === 'true' || picker.disabled).toBe(true);
});

test('presets update controlled application state, native save submits the color, and reset restores blue', async () => {
  const user = userEvent.setup(); render(<ColorPickerDemo />);
  await user.click(screen.getByRole('option', { name: 'Green' })); expect(selected()).toBe('Selected: #1fc16b'); expect(text().value).toBe('#1fc16b');
  await user.click(screen.getByRole('button', { name: 'Save color' })); expect(screen.getByRole('status', { name: 'Saved brand color' }).textContent).toBe('Saved: #1fc16b');
  await user.click(screen.getByRole('button', { name: 'Reset color' })); expect(selected()).toBe('Selected: #335cff'); expect(text().value).toBe('#335cff'); expect(screen.getByRole('status', { name: 'Saved brand color' }).textContent).toBe('No color saved.');
});

test('CSS text commits on Enter and blur, accepts names, and restores invalid or escaped edits', async () => {
  const user = userEvent.setup(); render(<ColorPickerDemo />);
  await user.clear(text()); await user.type(text(), 'rebeccapurple{Enter}'); expect(selected()).toBe('Selected: #663399');
  await user.clear(text()); await user.type(text(), '#ff0000'); await user.tab(); expect(selected()).toBe('Selected: #ff0000');
  await user.clear(text()); await user.type(text(), 'not-a-color{Enter}'); expect(text().value).toBe('#ff0000'); expect(selected()).toBe('Selected: #ff0000');
  await user.clear(text()); await user.type(text(), '#00ff00{Escape}'); expect(text().value).toBe('#ff0000');
});

test('opacity, hue, and area keyboard controls update the demo and preserve numeric semantics', async () => {
  const user = userEvent.setup(); render(<ColorPickerDemo />);
  const alpha = screen.getByRole('slider', { name: 'Opacity' }); alpha.focus(); await user.keyboard('{Home}'); expect(text().value).toMatch(/^#335cff00$/);
  await user.keyboard('{End}'); expect(text().value).toBe('#335cff');
  const hue = screen.getByRole('slider', { name: 'Hue' }); const before = selected(); hue.focus(); await user.keyboard('{ArrowRight}'); expect(selected()).not.toBe(before);
  expect(hue.getAttribute('aria-valuemin')).toBe('0'); expect(Number(hue.getAttribute('aria-valuemax'))).toBeGreaterThan(0);
  const area = screen.getByRole('slider', { name: 'Saturation and brightness' }); const previous = selected(); area.focus(); await user.keyboard('{ArrowLeft}{ArrowUp}'); expect(selected()).not.toBe(previous);
});

test('preset keyboard navigation has one tab stop and Enter selects the focused option', async () => {
  const user = userEvent.setup(); render(<ColorPickerDemo />);
  const options = screen.getAllByRole('option'); expect(options.filter((option) => option.tabIndex === 0)).toHaveLength(1);
  screen.getByRole('option', { name: 'Blue' }).focus(); await user.keyboard('{ArrowRight}{Enter}'); expect(document.activeElement).toBe(screen.getByRole('option', { name: 'Purple' })); expect(selected()).toBe('Selected: #7d52f4');
  await user.keyboard('{ArrowLeft}{Enter}'); expect(selected()).toBe('Selected: #335cff');
});

test('disabled fieldsets omit form data and read-only pickers stay focusable without changing', async () => {
  const user = userEvent.setup(); const view = render(<form><fieldset disabled><ColorPicker.Root aria-label="Blocked color" name="blocked" defaultValue="#ff0000" /></fieldset><ColorPicker.Root aria-label="Fixed color" name="fixed" defaultValue="#00ff00" readOnly><ColorPicker.Area><ColorPicker.AreaThumb aria-label="Fixed area" /></ColorPicker.Area><ColorPicker.Input aria-label="Fixed text" /></ColorPicker.Root></form>);
  const blocked = screen.getByRole('group', { name: 'Blocked color' }); expect(blocked.hasAttribute('data-disabled')).toBe(true);
  const fixed = screen.getByRole<HTMLInputElement>('textbox', { name: 'Fixed text' }); expect(fixed.readOnly).toBe(true); await user.type(fixed, 'blue'); expect(fixed.value).toBe('#00ff00');
  const thumb = screen.getByRole('slider', { name: 'Fixed area' }); thumb.focus(); await user.keyboard('{ArrowRight}'); expect(fixed.value).toBe('#00ff00');
  expect(Object.fromEntries(new FormData(view.container.querySelector('form')!))).toEqual({ fixed: '#00ff00' });
});

test('controllers preserve controlled callbacks, cancellation, invalid-value refusal, and focus', async () => {
  const controller = ColorPicker.createColorPickerController(); const changed = vi.fn(); const committed = vi.fn();
  function Controlled() { const [value, setValue] = useState('#335cff'); return <ColorPicker.Root aria-label="Managed color" value={value} controller={controller} onValueCommit={committed} onValueChange={(next, details) => { changed(next, details); if (next === '#ff0000') details.cancel(); else setValue(next); }} />; }
  render(<Controlled />);
  await act(async () => { expect(controller.setValue('not-a-color')).toBe(false); expect(controller.setValue('#ff0000')).toBe(false); }); expect(controller.getValue()).toBe('#335cff');
  await act(async () => { controller.setValue('#00ff00'); }); expect(controller.getValue()).toBe('#00ff00');
  await act(async () => { controller.focus(); }); expect(document.activeElement?.getAttribute('data-slot')).toBe('color-picker-area-thumb');
  await userEvent.setup().keyboard('{ArrowLeft}'); expect(changed).toHaveBeenCalled(); expect(committed).toHaveBeenCalled();
});

test('styled parts forward refs, custom rendering, state classes, children, and vertical slider orientation', () => {
  const root = createRef<HTMLDivElement>(); const area = createRef<HTMLDivElement>(); const thumb = createRef<HTMLDivElement>(); const slider = createRef<HTMLDivElement>(); const sliderThumb = createRef<HTMLDivElement>(); const input = createRef<HTMLInputElement>(); const swatch = createRef<HTMLDivElement>(); const eye = createRef<HTMLButtonElement>(); const swatches = createRef<HTMLDivElement>(); const item = createRef<HTMLButtonElement>();
  render(<ColorPicker.Root ref={root} render={<section />} aria-label="Custom color" className={() => 'custom-root'} defaultValue="#335cff"><ColorPicker.Area ref={area} className={() => 'custom-area'}><ColorPicker.AreaThumb ref={thumb} className={() => 'custom-thumb'} /></ColorPicker.Area><ColorPicker.Slider channel="alpha" orientation="vertical" ref={slider} className={() => 'custom-slider'}><ColorPicker.SliderThumb ref={sliderThumb} className={() => 'custom-slider-thumb'} /></ColorPicker.Slider><ColorPicker.Input ref={input} className={() => 'custom-input'} /><ColorPicker.Swatch ref={swatch} className={() => 'custom-swatch'}><span>Current</span></ColorPicker.Swatch><ColorPicker.EyeDropper ref={eye} className={() => 'custom-eye'}>Pick</ColorPicker.EyeDropper><ColorPicker.Swatches ref={swatches} className={() => 'custom-swatches'}><ColorPicker.SwatchItem value="#335cff" ref={item} className={() => 'custom-item'}>Blue</ColorPicker.SwatchItem></ColorPicker.Swatches></ColorPicker.Root>);
  for (const [ref, name] of [[root, 'root'], [area, 'area'], [thumb, 'thumb'], [slider, 'slider'], [sliderThumb, 'slider-thumb'], [input, 'input'], [swatch, 'swatch'], [eye, 'eye'], [swatches, 'swatches'], [item, 'item']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(root.current?.tagName).toBe('SECTION'); expect(slider.current?.getAttribute('data-orientation')).toBe('vertical'); expect(swatch.current?.textContent).toBe('Current'); expect(eye.current?.textContent).toBe('Pick');
});

test('server markup contains a named picker, initial form color, gradients, slider semantics, and presets', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<ColorPickerDemo />);
  expect(host.querySelector<HTMLInputElement>('[name="brand"]')?.value).toBe('#335cff'); expect(host.querySelectorAll('[role="slider"]')).toHaveLength(3); expect(host.querySelectorAll('[role="option"]')).toHaveLength(6);
  expect(host.querySelector<HTMLElement>('[data-slot="color-picker-area"]')?.style.getPropertyValue('--color-area-background')).toBeTruthy();
});

test('agents find the named color picker and can change and save its controlled value', async () => {
  render(<ColorPickerDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  const picker = entries.find((entry) => entry.component === 'color-picker'); expect(picker?.label).toBe('Brand color');
  const changed = await agent.act({ steps: [{ ref: 'Brand color', action: 'setValue', args: ['#1fc16b'] }] }); expect(changed.ok, changed.error?.message).toBe(true); expect(selected()).toBe('Selected: #1fc16b');
  const save = await agent.act({ steps: [{ ref: 'Save color', action: 'press' }] }); expect(save.ok, save.error?.message).toBe(true); expect(screen.getByRole('status', { name: 'Saved brand color' }).textContent).toBe('Saved: #1fc16b');
});
