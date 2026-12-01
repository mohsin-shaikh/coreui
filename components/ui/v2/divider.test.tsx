import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import DividerDemo from '@/components/demos/v2/divider-demo';
import * as Button from '@/components/ui/v2/button';
import * as Divider from '@/components/ui/v2/divider';

const agent = createAgent();

test('the demo distinguishes its horizontal and vertical separators from decorative lines', () => {
  const { container } = render(<DividerDemo />);
  expect(screen.getAllByRole('separator')).toHaveLength(2);
  expect(screen.getByRole('separator', { name: 'Profile sections' }).getAttribute('aria-orientation')).toBe('horizontal');
  expect(screen.getByRole('separator', { name: 'Activity metrics' }).getAttribute('aria-orientation')).toBe('vertical');
  expect(screen.getByText('OR')).toBeTruthy();
  const decorative = container.querySelectorAll('[data-slot="separator"][role="none"]');
  expect(decorative).toHaveLength(2);
  for (const line of decorative) {
    expect(line.hasAttribute('aria-orientation')).toBe(false);
    expect(line.getAttribute('data-orientation')).toBe('horizontal');
  }
});

test('changing orientation and decorative state updates the same divider', () => {
  const { rerender } = render(<Divider.Root aria-label="Sections" />);
  const line = screen.getByRole('separator', { name: 'Sections' });
  expect(line.getAttribute('data-orientation')).toBe('horizontal');

  rerender(<Divider.Root aria-label="Sections" orientation="vertical" />);
  expect(line.getAttribute('aria-orientation')).toBe('vertical');
  expect(line.getAttribute('data-orientation')).toBe('vertical');

  rerender(<Divider.Root orientation="vertical" decorative />);
  expect(screen.queryByRole('separator')).toBeNull();
  expect(line.getAttribute('role')).toBe('none');
  expect(line.hasAttribute('aria-orientation')).toBe(false);
  expect(line.getAttribute('data-orientation')).toBe('vertical');
});

test('keyboard focus skips both semantic and decorative dividers', async () => {
  const user = userEvent.setup();
  render(
    <>
      <Button.Root>Before</Button.Root>
      <DividerDemo />
      <Button.Root>After</Button.Root>
    </>,
  );
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Before' }));
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'After' }));
  await user.tab({ shift: true });
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Before' }));
});

test('custom elements, refs, state-based classes, and server attributes are preserved', () => {
  const ref = createRef<HTMLHRElement>();
  const { rerender } = render(
    <Divider.Root
      aria-label="Sections"
      orientation="vertical"
      render={<hr ref={ref} />}
      className={({ orientation }) => orientation === 'vertical' ? 'my-2' : 'my-4'}
    />,
  );
  const line = screen.getByRole('separator', { name: 'Sections' });
  expect(line.tagName).toBe('HR');
  expect(ref.current).toBe(line);
  expect(line.classList.contains('my-2')).toBe(true);

  rerender(
    <Divider.Root
      aria-label="Sections"
      render={<hr ref={ref} />}
      className={({ orientation }) => orientation === 'vertical' ? 'my-2' : 'my-4'}
    />,
  );
  expect(line.classList.contains('my-4')).toBe(true);

  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(<Divider.Root orientation="vertical" decorative />);
  const serverLine = host.querySelector('[data-slot="separator"]')!;
  expect(serverLine.getAttribute('role')).toBe('none');
  expect(serverLine.getAttribute('data-orientation')).toBe('vertical');
  expect(serverLine.hasAttribute('aria-orientation')).toBe(false);
});

test('passive dividers add no actionable entries to the agent snapshot', () => {
  render(<DividerDemo />);
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  expect(components).toEqual([]);
});
