import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import SliderDemo from '@/components/demos/v2/slider-demo';

function volume() {
  return screen.getByRole('slider', { name: 'Volume' });
}

test('arrow keys step the slider', async () => {
  const user = userEvent.setup();
  render(<SliderDemo />);

  expect((volume() as HTMLInputElement).value).toBe('33');

  volume().focus();
  await user.keyboard('{ArrowRight}');

  expect((volume() as HTMLInputElement).value).toBe('34');
});

test('an agent can find the slider and set its value', async () => {
  const agent = createAgent();
  render(<SliderDemo />);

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
  expect(components.map((entry) => entry.label)).toContain('Volume');

  const result = await agent.act({
    steps: [{ ref: 'Volume', action: 'setValue', args: [80] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect((volume() as HTMLInputElement).value).toBe('80');
});
