import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import DialogDemo from '@/components/demos/v2/dialog-demo';

function trigger() {
  return screen.getByRole('button', { name: 'Click to open' });
}

test('clicking the trigger opens the dialog and escape closes it', async () => {
  const user = userEvent.setup();
  render(<DialogDemo />);

  expect(screen.queryByRole('dialog')).toBeNull();

  await user.click(trigger());
  expect(screen.getByRole('dialog', { name: 'Payment Received' })).toBeTruthy();

  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(document.activeElement).toBe(trigger());
});

test('an agent can find the trigger and open the dialog', async () => {
  const agent = createAgent();
  render(<DialogDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Click to open');

  const result = await agent.act({
    steps: [{ ref: 'Click to open', action: 'setOpen', args: [true] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(screen.getByRole('dialog', { name: 'Payment Received' })).toBeTruthy();
});
