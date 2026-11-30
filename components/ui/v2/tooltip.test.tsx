import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import TooltipDemo from '@/components/demos/v2/tooltip-demo';

function trigger() {
  return screen.getByRole('button', { name: 'Hover or focus' });
}

test('focus opens the tooltip and escape closes it', async () => {
  const user = userEvent.setup();
  render(<TooltipDemo />);

  expect(screen.queryByRole('tooltip')).toBeNull();

  await user.tab();
  expect(document.activeElement).toBe(trigger());
  expect(await screen.findByRole('tooltip')).toBeTruthy();
  expect(screen.getByRole('tooltip').textContent).toContain(
    'Insert tooltip description here.',
  );

  await user.keyboard('{Escape}');
  expect(screen.queryByRole('tooltip')).toBeNull();
  expect(document.activeElement).toBe(trigger());
});

test('an agent can find the trigger and open the tooltip', async () => {
  const agent = createAgent();
  render(<TooltipDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Hover or focus');

  const result = await agent.act({
    steps: [{ ref: 'Hover or focus', action: 'setOpen', args: [true] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(screen.getByRole('tooltip').textContent).toContain(
    'Insert tooltip description here.',
  );
});
