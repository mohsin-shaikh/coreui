import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import AccordionDemo from '@/components/demos/v2/accordion-demo';

const payment =
  'Major credit and debit cards like Visa, MasterCard, and American Express, as well as digital payment options like PayPal and Apple Pay.';

test('opening one section closes the other', async () => {
  const user = userEvent.setup();
  render(<AccordionDemo />);

  expect(screen.queryByText(payment)).toBeNull();

  await user.click(
    screen.getByRole('button', { name: 'What payment methods are accepted?' }),
  );
  expect(screen.getByText(payment)).toBeTruthy();

  await user.click(
    screen.getByRole('button', { name: 'How can I track my order?' }),
  );
  expect(screen.queryByText(payment)).toBeNull();
  expect(
    screen.getByText(/Insert the accordion description here/),
  ).toBeTruthy();
});

test('an agent can open a section', async () => {
  const agent = createAgent();
  render(<AccordionDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Questions');

  const result = await agent.act({
    steps: [{ ref: 'Questions', action: 'setValue', args: [['payment']] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(screen.getByText(payment)).toBeTruthy();
});
