import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import ButtonDemo from '@/components/demos/v2/button-demo';

function button() {
  return screen.getByRole('button', { name: 'Button' });
}

test('clicking the button records the press', async () => {
  const user = userEvent.setup();
  render(<ButtonDemo />);

  expect(screen.getByText('Ready')).toBeTruthy();

  await user.click(button());
  expect(screen.getByText('Pressed 1')).toBeTruthy();
});

test('an agent can press the button', async () => {
  const agent = createAgent();
  render(<ButtonDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Button');

  const result = await agent.act({
    steps: [{ ref: 'Button', action: 'press' }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(screen.getByText('Pressed 1')).toBeTruthy();
});
