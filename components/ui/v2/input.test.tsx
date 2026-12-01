import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import InputDemo from '@/components/demos/v2/input-demo';

function email() {
  return screen.getByRole('textbox', { name: 'Email' });
}

test('typing updates the email', async () => {
  const user = userEvent.setup();
  render(<InputDemo />);

  await user.click(screen.getByText('Email'));
  await user.keyboard('ada@zuupee.com');

  expect((email() as HTMLInputElement).value).toBe('ada@zuupee.com');
});

test('an agent can find the input and set its value', async () => {
  const agent = createAgent();
  render(<InputDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Email');

  const result = await agent.act({
    steps: [{ ref: 'Email', action: 'setValue', args: ['ada@zuupee.com'] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect((email() as HTMLInputElement).value).toBe('ada@zuupee.com');
});
