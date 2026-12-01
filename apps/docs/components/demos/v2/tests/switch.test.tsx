import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import SwitchDemo from '@/components/demos/v2/switch-demo';

function digest() {
  return screen.getByRole('switch', { name: 'Weekly digest' });
}

test('clicking the switch turns it on and off', async () => {
  const user = userEvent.setup();
  render(<SwitchDemo />);

  expect(digest().getAttribute('aria-checked')).toBe('false');

  await user.click(digest());
  expect(digest().getAttribute('aria-checked')).toBe('true');

  await user.click(screen.getByText('Weekly digest'));
  expect(digest().getAttribute('aria-checked')).toBe('false');
});

test('space toggles the switch', async () => {
  const user = userEvent.setup();
  render(<SwitchDemo />);

  digest().focus();
  await user.keyboard(' ');

  expect(digest().getAttribute('aria-checked')).toBe('true');
});

test('an agent can find the switch and turn it on', async () => {
  const agent = createAgent();
  render(<SwitchDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Weekly digest');

  const result = await agent.act({
    steps: [{ ref: 'Weekly digest', action: 'setChecked', args: [true] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(digest().getAttribute('aria-checked')).toBe('true');
});
