import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import InputDemo from '@/components/demos/v2/input-demo';
import InputClearDemo from '@/components/demos/v2/input-clear-demo';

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

test('the clear button empties the input, returns focus to it and hides', async () => {
  const user = userEvent.setup();
  render(<InputClearDemo />);

  const input = screen.getByRole<HTMLInputElement>('searchbox', { name: 'Search people' });
  expect(input.value).toBe('Ines');

  await user.click(screen.getByRole('button', { name: 'Clear search' }));

  expect(input.value).toBe('');
  expect(document.activeElement).toBe(input);
  expect(screen.queryByRole('button', { name: 'Clear search' })).toBeNull();

  await user.type(input, 'Kofi');
  expect(screen.getByRole('button', { name: 'Clear search' })).toBeTruthy();
});

test('escape clears a filled input', async () => {
  const user = userEvent.setup();
  render(<InputClearDemo />);

  const input = screen.getByRole<HTMLInputElement>('searchbox', { name: 'Search people' });
  input.focus();
  await user.keyboard('{Escape}');

  expect(input.value).toBe('');
});
