import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import SelectDemo from '@/components/demos/v2/select-demo';

test('choosing an item shows it on the trigger', async () => {
  const user = userEvent.setup();
  render(<SelectDemo />);

  await user.click(screen.getByRole('combobox', { name: 'Fruit' }));
  await user.click(screen.getByRole('option', { name: 'Banana' }));

  expect(screen.getByRole('combobox', { name: 'Fruit' }).textContent).toContain(
    'Banana',
  );
  expect(screen.queryByRole('listbox')).toBeNull();
});

test('arrow keys open the list and choose the first item', async () => {
  const user = userEvent.setup();
  render(<SelectDemo />);

  screen.getByRole('combobox', { name: 'Fruit' }).focus();
  await user.keyboard('{ArrowDown}{Enter}');

  expect(screen.getByRole('combobox', { name: 'Fruit' }).textContent).toContain(
    'Apple',
  );
});

test('an agent can find the select and set its value', async () => {
  const agent = createAgent();
  render(<SelectDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Fruit');

  const result = await agent.act({
    steps: [{ ref: 'Fruit', action: 'setValue', args: ['grapes'] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(screen.getByRole('combobox', { name: 'Fruit' }).textContent).toContain(
    'Grapes',
  );
});
