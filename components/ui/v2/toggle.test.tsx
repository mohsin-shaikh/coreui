import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import ToggleDemo from '@/components/demos/v2/toggle-demo';
import * as Toggle from '@/components/ui/v2/toggle';

const agent = createAgent();
const button = (name: string) => screen.getByRole<HTMLButtonElement>('button', { name });

function tabbableButtons(group: HTMLElement) {
  return within(group).getAllByRole<HTMLButtonElement>('button').filter((item) => item.tabIndex === 0);
}

test('the demo standalone toggle keeps its name and updates status for pointer, Space, and Enter presses', async () => {
  const user = userEvent.setup();
  render(<ToggleDemo />);
  const pin = button('Pin document');
  expect(pin.type).toBe('button');
  expect(pin.getAttribute('aria-pressed')).toBe('false');
  expect(pin.hasAttribute('data-pressed')).toBe(false);
  expect(pin.hasAttribute('aria-disabled')).toBe(false);
  expect(pin.querySelector('[data-slot="toggle-icon"]')?.getAttribute('aria-hidden')).toBe('true');
  expect(screen.getByRole('status', { name: 'Document pin status' }).textContent).toBe('Not pinned');
  await user.click(pin);
  expect(pin.getAttribute('aria-pressed')).toBe('true');
  expect(pin.hasAttribute('data-pressed')).toBe(true);
  expect(screen.getByRole('status', { name: 'Document pin status' }).textContent).toBe('Pinned');
  await user.keyboard(' ');
  expect(pin.getAttribute('aria-pressed')).toBe('false');
  await user.keyboard('{Enter}');
  expect(pin.getAttribute('aria-pressed')).toBe('true');
  expect(button('Pin document')).toBe(pin);
});

test('the demo combines formatting, removes each format, and keeps exactly one alignment selected', async () => {
  const user = userEvent.setup();
  render(<ToggleDemo />);
  const preview = screen.getByLabelText('Text preview');
  for (const [label, className] of [['Bold', 'font-semibold'], ['Italic', 'italic'], ['Underline', 'underline']]) {
    await user.click(button(label));
    expect(button(label).getAttribute('aria-pressed')).toBe('true');
    expect(preview.classList.contains(className)).toBe(true);
  }
  for (const [label, className] of [['Bold', 'font-semibold'], ['Italic', 'italic'], ['Underline', 'underline']]) {
    await user.click(button(label));
    expect(button(label).getAttribute('aria-pressed')).toBe('false');
    expect(preview.classList.contains(className)).toBe(false);
  }
  for (const [label, className] of [['Align center', 'text-center'], ['Align end', 'text-end'], ['Align start', 'text-start']]) {
    await user.click(button(label));
    await user.click(button(label));
    expect(button(label).getAttribute('aria-pressed')).toBe('true');
    expect(preview.classList.contains(className)).toBe(true);
    const alignment = screen.getByRole('group', { name: 'Text alignment' });
    expect(within(alignment).getAllByRole('button', { pressed: true })).toHaveLength(1);
  }
});

test('demo groups have one tab stop, arrows move focus without pressing, and disabled items reject presses', async () => {
  const user = userEvent.setup();
  render(<ToggleDemo />);
  const formatting = screen.getByRole('group', { name: 'Text formatting' });
  expect(tabbableButtons(formatting)).toHaveLength(1);
  await user.tab();
  expect(document.activeElement).toBe(button('Pin document'));
  await user.tab();
  expect(document.activeElement).toBe(button('Bold'));
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(button('Italic'));
  expect(button('Italic').getAttribute('aria-pressed')).toBe('false');
  await user.keyboard(' ');
  expect(button('Italic').getAttribute('aria-pressed')).toBe('true');
  await user.keyboard('{ArrowLeft}{Enter}');
  expect(document.activeElement).toBe(button('Bold'));
  expect(button('Bold').getAttribute('aria-pressed')).toBe('true');
  await user.keyboard('{End}');
  const disabled = button('Strikethrough');
  expect(document.activeElement).toBe(disabled);
  expect(disabled.disabled).toBe(false);
  expect(disabled.getAttribute('aria-disabled')).toBe('true');
  expect(disabled.hasAttribute('data-disabled')).toBe(true);
  await user.keyboard(' {Enter}');
  await user.click(disabled);
  expect(disabled.getAttribute('aria-pressed')).toBe('false');
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(button('Bold'));
  await user.keyboard('{ArrowLeft}');
  expect(document.activeElement).toBe(disabled);
  await user.keyboard('{Home}');
  expect(document.activeElement).toBe(button('Bold'));
  expect(tabbableButtons(formatting)).toHaveLength(1);
  await user.tab();
  expect(document.activeElement).toBe(button('Align start'));
});

test('vertical and right-to-left navigation follow orientation, direction, and loop settings', async () => {
  const user = userEvent.setup();
  const fixture = (orientation: 'vertical' | 'horizontal', dir: 'ltr' | 'rtl') => (
    <div dir={dir}>
      <Toggle.Group orientation={orientation} loop={false} aria-label="Tools">
        <Toggle.Root value="select">Select</Toggle.Root>
        <Toggle.Root value="draw">Draw</Toggle.Root>
        <Toggle.Root value="erase">Erase</Toggle.Root>
      </Toggle.Group>
    </div>
  );
  const { rerender } = render(fixture('vertical', 'ltr'));
  expect(screen.getByRole('group', { name: 'Tools' }).getAttribute('data-orientation')).toBe('vertical');
  await user.tab();
  await user.keyboard('{ArrowDown}');
  expect(document.activeElement).toBe(button('Draw'));
  await user.keyboard('{ArrowUp}');
  expect(document.activeElement).toBe(button('Select'));
  await user.keyboard('{ArrowUp}');
  expect(document.activeElement).toBe(button('Select'));
  await user.keyboard('{End}{ArrowDown}');
  expect(document.activeElement).toBe(button('Erase'));
  rerender(fixture('horizontal', 'rtl'));
  expect(screen.getByRole('group', { name: 'Tools' }).getAttribute('data-orientation')).toBe('horizontal');
  await user.keyboard('{Home}{ArrowLeft}');
  expect(document.activeElement).toBe(button('Draw'));
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(button('Select'));
});

test('native disabled toggles skip Tab and focusable disabled toggles and groups stay discoverable without changing', async () => {
  const user = userEvent.setup();
  render(
    <>
      <Toggle.Root disabled defaultPressed>Native disabled</Toggle.Root>
      <Toggle.Root disabled focusableWhenDisabled>Focusable disabled</Toggle.Root>
      <Toggle.Group aria-label="Unavailable tools" disabled defaultValue={['select']}>
        <Toggle.Root value="select">Select</Toggle.Root>
        <Toggle.Root value="draw">Draw</Toggle.Root>
      </Toggle.Group>
    </>,
  );
  expect(button('Native disabled').disabled).toBe(true);
  expect(button('Native disabled').getAttribute('aria-pressed')).toBe('true');
  await user.click(button('Native disabled'));
  expect(button('Native disabled').getAttribute('aria-pressed')).toBe('true');
  await user.tab();
  expect(document.activeElement).toBe(button('Focusable disabled'));
  expect(button('Focusable disabled').disabled).toBe(false);
  expect(button('Focusable disabled').getAttribute('aria-disabled')).toBe('true');
  await user.keyboard(' {Enter}');
  expect(button('Focusable disabled').getAttribute('aria-pressed')).toBe('false');
  await user.tab();
  const group = screen.getByRole('group', { name: 'Unavailable tools' });
  expect(group.hasAttribute('data-disabled')).toBe(true);
  expect(document.activeElement).toBe(button('Select'));
  await user.keyboard('{ArrowRight} {Enter}');
  expect(document.activeElement).toBe(button('Draw'));
  expect(button('Select').getAttribute('aria-pressed')).toBe('true');
  expect(button('Draw').getAttribute('aria-pressed')).toBe('false');
});

test('custom renders, refs, state classes, icon mirroring, and children preserve behavior without submitting forms', async () => {
  const user = userEvent.setup();
  const toggleRef = createRef<HTMLButtonElement>();
  const iconRef = createRef<HTMLSpanElement>();
  const groupRef = createRef<HTMLElement>();
  const submit = vi.fn((event: React.SubmitEvent<HTMLFormElement>) => event.preventDefault());
  render(
    <form onSubmit={submit}>
      <Toggle.Group render={<section ref={groupRef} />} aria-label="Custom tools" className={(state) => state.value.length ? 'group-selected' : 'group-empty'}>
        <Toggle.Root ref={toggleRef} value="edit" aria-label="Edit" className={(state) => state.pressed ? 'toggle-on' : 'toggle-off'} render={(props, state) => <button {...props} title={state.pressed ? 'Pressed' : 'Unpressed'} />}>
          {(state) => <><Toggle.Icon ref={iconRef} mirror className={(icon) => icon.mirror ? 'mirrored-icon' : ''}>→</Toggle.Icon>Edit{state.pressed ? ' on' : ' off'}</>}
        </Toggle.Root>
      </Toggle.Group>
    </form>,
  );
  expect(groupRef.current?.tagName).toBe('SECTION');
  expect(groupRef.current?.classList.contains('group-empty')).toBe(true);
  expect(toggleRef.current?.classList.contains('toggle-off')).toBe(true);
  expect(iconRef.current?.getAttribute('aria-hidden')).toBe('true');
  expect(iconRef.current?.hasAttribute('data-mirror')).toBe(true);
  expect(iconRef.current?.classList.contains('mirrored-icon')).toBe(true);
  await user.click(button('Edit'));
  expect(toggleRef.current?.classList.contains('toggle-on')).toBe(true);
  expect(toggleRef.current?.title).toBe('Pressed');
  expect(groupRef.current?.classList.contains('group-selected')).toBe(true);
  expect(button('Edit')).toBe(toggleRef.current);
  expect(toggleRef.current?.textContent).toContain('Edit on');
  expect(submit).not.toHaveBeenCalled();
  expect([...new FormData(toggleRef.current!.form!)]).toEqual([]);
});

test('controllers and controlled callbacks preserve cancellation and array values', async () => {
  const user = userEvent.setup();
  const pin = Toggle.createToggleController();
  const formats = Toggle.createToggleGroupController<'bold' | 'italic'>();
  const pressedChange = vi.fn();
  const valueChange = vi.fn();
  let allowPress = false;
  function Controlled() {
    const [pressed, setPressed] = useState(false);
    const [value, setValue] = useState<('bold' | 'italic')[]>([]);
    return (
      <>
        <Toggle.Root controller={pin} pressed={pressed} onPressedChange={(next, details) => { pressedChange(next, details); if (!allowPress) details.cancel(); else setPressed(next); }}>Pin</Toggle.Root>
        <Toggle.Group multiple controller={formats} value={value} onValueChange={(next, details) => { valueChange(next, details); setValue(next); }} aria-label="Formats">
          <Toggle.Root value="bold">Bold</Toggle.Root>
          <Toggle.Root value="italic" onPressedChange={(_, details) => details.cancel()}>Italic</Toggle.Root>
        </Toggle.Group>
      </>
    );
  }
  render(<Controlled />);
  await user.click(button('Pin'));
  expect(button('Pin').getAttribute('aria-pressed')).toBe('false');
  expect(pressedChange).toHaveBeenLastCalledWith(true, expect.objectContaining({ reason: 'press' }));
  allowPress = true;
  act(() => { pin.setPressed(true); });
  expect(pin.isPressed()).toBe(true);
  act(() => { pin.toggle(); pin.focus(); });
  expect(button('Pin').getAttribute('aria-pressed')).toBe('false');
  expect(document.activeElement).toBe(button('Pin'));
  await user.click(button('Italic'));
  expect(valueChange).not.toHaveBeenCalled();
  act(() => { formats.setValue(['bold']); });
  expect(formats.getValue()).toEqual(['bold']);
  expect(button('Bold').getAttribute('aria-pressed')).toBe('true');
  act(() => { formats.toggle('bold'); });
  expect(formats.getValue()).toEqual([]);
  act(() => { formats.focus('bold'); });
  expect(document.activeElement).toBe(button('Bold'));
});

test('server markup preserves pressed and disabled states, icon semantics, and group names', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(
    <Toggle.Group aria-label="Server formatting" defaultValue={['bold']}>
      <Toggle.Root value="bold"><Toggle.Icon>B</Toggle.Icon>Bold</Toggle.Root>
      <Toggle.Root value="italic" disabled>Italic</Toggle.Root>
    </Toggle.Group>,
  );
  const group = within(host).getByRole('group', { name: 'Server formatting' });
  const bold = within(group).getByRole<HTMLButtonElement>('button', { name: 'Bold' });
  expect(bold.type).toBe('button');
  expect(bold.getAttribute('aria-pressed')).toBe('true');
  expect(bold.querySelector('[data-slot="toggle-icon"]')?.getAttribute('aria-hidden')).toBe('true');
  expect(within(group).getByRole('button', { name: 'Italic' }).getAttribute('aria-disabled')).toBe('true');
});

test('agents can discover every toggle and update standalone and grouped demo states', async () => {
  render(<ToggleDemo />);
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = components.map((entry) => entry.label);
  for (const label of ['Pin document', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Text formatting', 'Align start', 'Align center', 'Align end', 'Text alignment']) expect(labels).toContain(label);
  expect(components.find((entry) => entry.label === 'Strikethrough')?.actions).toEqual([]);
  const selected = ['Pin document', 'Bold', 'Italic', 'Underline', 'Align center'].map((label) => components.find((entry) => entry.label === label)!);
  const result = await agent.act({ steps: selected.map((entry) => ({ ref: entry.ref, action: 'setPressed', args: [true] })) });
  expect(result).toMatchObject({ ok: true });
  expect(screen.getByRole('status', { name: 'Document pin status' }).textContent).toBe('Pinned');
  for (const label of ['Pin document', 'Bold', 'Italic', 'Underline', 'Align center']) expect(button(label).getAttribute('aria-pressed')).toBe('true');
  expect(button('Align start').getAttribute('aria-pressed')).toBe('false');
  const preview = screen.getByLabelText('Text preview');
  for (const className of ['font-semibold', 'italic', 'underline', 'text-center']) expect(preview.classList.contains(className)).toBe(true);
});
