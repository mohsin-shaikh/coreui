import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import CheckboxDemo from '@/components/demos/v2/checkbox-demo';

function terms() {
  return screen.getByRole('checkbox', { name: 'Accept terms' });
}

test('clicking the checkbox and its label toggles it', async () => {
  const user = userEvent.setup();
  render(<CheckboxDemo />);

  expect(terms().getAttribute('aria-checked')).toBe('false');

  await user.click(terms());
  expect(terms().getAttribute('aria-checked')).toBe('true');

  await user.click(screen.getByText('Accept terms'));
  expect(terms().getAttribute('aria-checked')).toBe('false');
});

test('space toggles the checkbox', async () => {
  const user = userEvent.setup();
  render(<CheckboxDemo />);

  terms().focus();
  await user.keyboard(' ');

  expect(terms().getAttribute('aria-checked')).toBe('true');
});

test('an agent can find the checkbox and check it', async () => {
  const agent = createAgent();
  render(<CheckboxDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Accept terms');

  const result = await agent.act({
    steps: [{ ref: 'Accept terms', action: 'setChecked', args: [true] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(terms().getAttribute('aria-checked')).toBe('true');
});
