import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import DropdownDemo from '@/components/demos/v2/dropdown-demo';

function trigger() {
  return screen.getByRole('button', { name: 'Open Dropdown' });
}

test('choosing an item closes the menu', async () => {
  const user = userEvent.setup();
  render(<DropdownDemo />);

  expect(screen.queryByRole('menu')).toBeNull();

  await user.click(trigger());
  await user.click(screen.getByRole('menuitem', { name: 'Settings' }));

  expect(screen.queryByRole('menu')).toBeNull();
});

test('an agent can find the trigger and open the menu', async () => {
  const agent = createAgent();
  render(<DropdownDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Open Dropdown');

  const result = await agent.act({
    steps: [{ ref: 'Open Dropdown', action: 'setOpen', args: [true] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(screen.getByRole('menuitem', { name: 'Settings' })).toBeTruthy();
});
