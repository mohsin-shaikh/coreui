import { useState } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import SegmentedControlDemo from '@/components/demos/v2/segmented-control-demo';
import * as SegmentedControl from '@/components/ui/v2/segmented-control';

function item(name: string) {
  return screen.getByRole('radio', { name });
}

test('choosing a theme checks only that item and keeps it checked on a second press', async () => {
  const user = userEvent.setup();
  render(<SegmentedControlDemo />);

  expect(item('System').getAttribute('aria-checked')).toBe('true');

  await user.click(item('Dark'));
  await user.click(item('Dark'));

  expect(item('Dark').getAttribute('aria-checked')).toBe('true');
  expect(item('System').getAttribute('aria-checked')).toBe('false');
  expect(item('Light').getAttribute('aria-checked')).toBe('false');
});

test('Tab enters on the checked item, arrows select and wrap, and Tab leaves the group', async () => {
  const user = userEvent.setup();
  render(
    <>
      <SegmentedControlDemo />
      <button type="button">Continue</button>
    </>,
  );

  await user.tab();
  expect(document.activeElement).toBe(item('System'));

  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(item('Light'));
  expect(item('Light').getAttribute('aria-checked')).toBe('true');

  await user.keyboard('{ArrowLeft}');
  expect(document.activeElement).toBe(item('System'));
  expect(item('System').getAttribute('aria-checked')).toBe('true');

  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Continue' }));
});

test('disabled items reject clicks and are skipped by keyboard navigation', async () => {
  const user = userEvent.setup();
  render(
    <SegmentedControl.Root aria-label="Range" defaultValue="day">
      <SegmentedControl.Indicator />
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="week" disabled>Week</SegmentedControl.Item>
      <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
    </SegmentedControl.Root>,
  );

  await user.click(item('Week'));
  expect(item('Day').getAttribute('aria-checked')).toBe('true');

  await user.tab();
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(item('Month'));
  expect(item('Month').getAttribute('aria-checked')).toBe('true');
});

test('submits the chosen value, restores the default on reset, and omits a disabled control', async () => {
  const user = userEvent.setup();
  const { rerender } = render(
    <form aria-label="Preferences">
      <SegmentedControlDemo />
      <button type="reset">Reset</button>
    </form>,
  );
  const form = screen.getByRole('form', { name: 'Preferences' }) as HTMLFormElement;

  await user.click(item('Light'));
  expect(new FormData(form).get('theme')).toBe('light');

  await user.click(screen.getByRole('button', { name: 'Reset' }));
  await waitFor(() => expect(item('System').getAttribute('aria-checked')).toBe('true'));
  expect(new FormData(form).get('theme')).toBe('system');

  rerender(
    <form aria-label="Preferences">
      <SegmentedControl.Root aria-label="Theme" name="theme" defaultValue="system" disabled>
        <SegmentedControl.Item value="light">Light</SegmentedControl.Item>
        <SegmentedControl.Item value="system">System</SegmentedControl.Item>
      </SegmentedControl.Root>
    </form>,
  );

  await user.click(item('Light'));
  expect(item('System').getAttribute('aria-checked')).toBe('true');
  expect(new FormData(form).has('theme')).toBe(false);
});

test('controlled selection updates the parent and state-based classes', async () => {
  function Controlled() {
    const [value, setValue] = useState<'day' | 'month' | null>('day');
    return (
      <>
        <SegmentedControl.Root aria-label="Range" value={value} onValueChange={setValue}>
          <SegmentedControl.Indicator />
          <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
          <SegmentedControl.Item value="month" className={({ checked }) => checked ? 'font-bold' : ''}>
            Month
          </SegmentedControl.Item>
        </SegmentedControl.Root>
        <output aria-label="Selected range">{value}</output>
      </>
    );
  }

  const user = userEvent.setup();
  render(<Controlled />);

  await user.click(item('Month'));
  expect(screen.getByLabelText('Selected range').textContent).toBe('month');
  expect(item('Month').classList.contains('font-bold')).toBe(true);
});

test('read-only items remain focusable without changing the selected value', async () => {
  const user = userEvent.setup();
  render(
    <SegmentedControl.Root aria-label="Range" defaultValue="day" readOnly>
      <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
    </SegmentedControl.Root>,
  );

  await user.tab();
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(item('Month'));
  expect(item('Day').getAttribute('aria-checked')).toBe('true');

  await user.click(item('Month'));
  expect(item('Day').getAttribute('aria-checked')).toBe('true');
});

test('an agent can find the named control and choose a theme', async () => {
  const agent = createAgent();
  render(<SegmentedControlDemo />);

  expect(agent.snapshot().some((entry) => entry.label === 'Theme')).toBe(true);

  const result = await agent.act({
    steps: [{ ref: 'Theme', action: 'setValue', args: ['dark'] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(item('Dark').getAttribute('aria-checked')).toBe('true');
});
