import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import RadioDemo from '@/components/demos/v2/radio-demo';

function option(name: string) {
  return screen.getByRole('radio', { name });
}

test('clicking a radio and its label checks it', async () => {
  const user = userEvent.setup();
  render(<RadioDemo />);

  expect(option('Standard').getAttribute('aria-checked')).toBe('true');
  expect(option('Express').getAttribute('aria-checked')).toBe('false');

  await user.click(option('Express'));
  expect(option('Express').getAttribute('aria-checked')).toBe('true');
  expect(option('Standard').getAttribute('aria-checked')).toBe('false');

  await user.click(screen.getByText('Overnight'));
  expect(option('Overnight').getAttribute('aria-checked')).toBe('true');
});

test('arrow keys move the selection', async () => {
  const user = userEvent.setup();
  render(<RadioDemo />);

  option('Standard').focus();
  await user.keyboard('{ArrowDown}');

  expect(option('Express').getAttribute('aria-checked')).toBe('true');
});

test('an agent can find the group and set its value', async () => {
  const agent = createAgent();
  render(<RadioDemo />);

  const components = agent
    .snapshot()
    .filter(
      (entry) =>
        !entry.offPage &&
        entry.component !== 'more' &&
        entry.component !== 'closed',
    );

  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
  expect(components.map((entry) => entry.label)).toContain('Shipping speed');

  const result = await agent.act({
    steps: [{ ref: 'Shipping speed', action: 'setValue', args: ['overnight'] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(option('Overnight').getAttribute('aria-checked')).toBe('true');
});
