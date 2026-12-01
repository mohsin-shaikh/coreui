import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import DropdownDemo from '@/components/demos/v2/dropdown-demo';
import DropdownOptionsDemo from '@/components/demos/v2/dropdown-options-demo';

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

test('checkbox and radio items keep their state and show a mark', async () => {
  const user = userEvent.setup();
  render(<DropdownOptionsDemo />);

  await user.click(screen.getByRole('button', { name: 'Options' }));
  const grid = screen.getByRole('menuitemcheckbox', { name: 'Show grid' });
  expect(grid.getAttribute('aria-checked')).toBe('true');
  expect(grid.querySelector('[data-slot="menu-item-indicator"]')).toBeTruthy();

  await user.click(grid);
  expect(screen.getByRole('menuitemcheckbox', { name: 'Show grid' }).getAttribute('aria-checked')).toBe('false');

  await user.click(screen.getByRole('menuitemradio', { name: 'Compact' }));
  expect(screen.getByRole('menuitemradio', { name: 'Compact' }).getAttribute('aria-checked')).toBe('true');
  expect(screen.getByRole('menuitemradio', { name: 'Comfortable' }).getAttribute('aria-checked')).toBe('false');
});

test('groups are named, icons stay out of item names and the separator is not an item', async () => {
  const user = userEvent.setup();
  render(<DropdownOptionsDemo />);

  await user.click(screen.getByRole('button', { name: 'Options' }));

  expect(screen.getByRole('group', { name: 'File' })).toBeTruthy();
  expect(screen.getByRole('group', { name: 'View' })).toBeTruthy();
  expect(screen.getByRole('menuitem', { name: 'Rename' }).getAttribute('aria-keyshortcuts')).toBeTruthy();
  expect(screen.getByRole('menuitem', { name: 'Delete' }).hasAttribute('data-destructive')).toBe(true);
  expect(screen.getAllByRole('separator')).toHaveLength(2);
});

test('arrow right opens the share submenu', async () => {
  const user = userEvent.setup();
  render(<DropdownOptionsDemo />);

  await user.click(screen.getByRole('button', { name: 'Options' }));
  screen.getByRole('menuitem', { name: 'Share' }).focus();
  await user.keyboard('{ArrowRight}');

  expect(await screen.findByRole('menuitem', { name: 'Copy link' })).toBeTruthy();
});

test('an agent can open the options menu and every part is named', async () => {
  const agent = createAgent();
  render(<DropdownOptionsDemo />);

  const result = await agent.act({
    steps: [{ ref: 'Options', action: 'setOpen', args: [true] }],
  });
  expect(result).toMatchObject({ ok: true });

  const components = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
});
