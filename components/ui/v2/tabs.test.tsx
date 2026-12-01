import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import TabsDemo from '@/components/demos/v2/tabs-demo';

test('selecting a tab shows its panel', async () => {
  const user = userEvent.setup();
  render(<TabsDemo />);

  screen.getByRole('tab', { selected: true, name: 'Overview' });
  expect(screen.getByRole('tabpanel').textContent).toContain(
    'Usage, members, and recent activity.',
  );

  await user.click(screen.getByRole('tab', { name: 'Settings' }));

  screen.getByRole('tab', { selected: true, name: 'Settings' });
  expect(screen.getByRole('tabpanel').textContent).toContain(
    'Name, visibility, and notifications.',
  );
});

test('an agent can find the tabs and select one', async () => {
  const agent = createAgent();
  render(<TabsDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Project');

  const result = await agent.act({
    steps: [{ ref: 'Project', action: 'setValue', args: ['dashboard'] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(screen.getByRole('tabpanel').textContent).toContain(
    'Charts for the last 30 days.',
  );
});
