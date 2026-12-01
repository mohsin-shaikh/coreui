import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import TextareaDemo from '@/components/demos/v2/textarea-demo';

function message() {
  return screen.getByRole('textbox', { name: 'Message' });
}

test('enter starts a new line', async () => {
  const user = userEvent.setup();
  render(<TextareaDemo />);

  await user.click(message());
  await user.keyboard('Hello{Enter}there');

  expect((message() as HTMLTextAreaElement).value).toBe('Hello\nthere');
});

test('an agent can find the textarea and set its value', async () => {
  const agent = createAgent();
  render(<TextareaDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Message');

  const result = await agent.act({
    steps: [{ ref: 'Message', action: 'setValue', args: ['Hello\nthere'] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect((message() as HTMLTextAreaElement).value).toBe('Hello\nthere');
});
