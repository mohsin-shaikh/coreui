import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import DrawerDemo from '@/components/demos/v2/drawer-demo';

function trigger() {
  return screen.getByRole('button', { name: 'Open Drawer' });
}

test('clicking the trigger opens the drawer and escape closes it', async () => {
  const user = userEvent.setup();
  render(<DrawerDemo />);

  expect(screen.queryByRole('dialog')).toBeNull();

  await user.click(trigger());
  expect(screen.getByRole('dialog', { name: 'Drawer Title' })).toBeTruthy();

  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(document.activeElement).toBe(trigger());
});

test('an agent can find the trigger and open the drawer', async () => {
  const agent = createAgent();
  render(<DrawerDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Open Drawer');

  const result = await agent.act({
    steps: [{ ref: 'Open Drawer', action: 'setOpen', args: [true] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(screen.getByRole('dialog', { name: 'Drawer Title' })).toBeTruthy();
});

test('the description describes the drawer', async () => {
  const user = userEvent.setup();
  render(<DrawerDemo />);

  await user.click(screen.getByRole('button', { name: 'Open Drawer' }));

  const dialog = screen.getByRole('dialog', { name: 'Drawer Title' });
  const description = screen.getByText('Review the details before you continue.');
  expect(dialog.getAttribute('aria-describedby')).toContain(description.id);
});
