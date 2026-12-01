import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import ButtonGroupDemo from '@/components/demos/v2/button-group-demo';

function item(name: string) {
  return screen.getByRole('button', { name });
}

test('choosing a view presses that item', async () => {
  const user = userEvent.setup();
  render(<ButtonGroupDemo />);

  expect(item('Grid view').getAttribute('aria-pressed')).toBe('true');

  await user.click(item('List view'));

  expect(item('List view').getAttribute('aria-pressed')).toBe('true');
  expect(item('Grid view').getAttribute('aria-pressed')).toBe('false');
});

test('an agent can choose a view', async () => {
  const agent = createAgent();
  render(<ButtonGroupDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('View');

  const result = await agent.act({
    steps: [{ ref: 'View', action: 'setValue', args: [['list']] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(item('List view').getAttribute('aria-pressed')).toBe('true');
});
