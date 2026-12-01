import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import ButtonDemo from '@/components/demos/v2/button-demo';
import * as V2Button from '@/components/ui/v2/button';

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

test('defaults to the primary filled medium look and type="button"', () => {
  render(<V2Button.Root>Save</V2Button.Root>);
  const element = screen.getByRole('button', { name: 'Save' });

  expect(element.getAttribute('type')).toBe('button');
  expect(element.className).toContain('bg-primary-base');
  expect(element.className).toContain('h-10');
  expect(element.className).not.toContain('ring-1');
});

test('variant, mode and size pick the matching v1 look', () => {
  render(
    <V2Button.Root variant="neutral" mode="stroke" size="xsmall">
      Cancel
    </V2Button.Root>,
  );
  const { className } = screen.getByRole('button', { name: 'Cancel' });

  expect(className).toContain('ring-1 ring-inset');
  expect(className).toContain('ring-stroke-soft-200');
  expect(className).toContain('text-text-sub-600');
  expect(className).toContain('h-8');
  expect(className).not.toContain('bg-primary-base');
  expect(className).not.toContain('h-10');
});

test('className overrides the look and can read the button state', async () => {
  let finish!: () => void;
  render(
    <V2Button.Root
      onClick={() => new Promise<void>((resolve) => (finish = resolve))}
      className={(state) => (state.pending ? 'bg-bg-strong-950' : undefined)}
    >
      Upload
    </V2Button.Root>,
  );
  const element = screen.getByRole('button', { name: 'Upload' });
  expect(element.className).toContain('bg-primary-base');

  fireEvent.click(element);
  expect(element.hasAttribute('data-pending')).toBe(true);
  expect(element.className).toContain('bg-bg-strong-950');
  expect(element.className).not.toContain('bg-primary-base');

  await act(async () => finish());
  expect(element.hasAttribute('data-pending')).toBe(false);
  expect(element.className).toContain('bg-primary-base');
});

test('children can read the error state to offer a retry', async () => {
  render(
    <V2Button.Root onClick={() => Promise.reject(new Error('offline'))}>
      {(state) => (state.error ? 'Try again' : 'Publish')}
    </V2Button.Root>,
  );

  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Publish' })));
  expect(screen.getByRole('button', { name: 'Try again' })).toBeTruthy();
});

test('render turns the button into a link', () => {
  render(
    <V2Button.Root render={<a href="https://example.com/settings" />} variant="neutral" mode="ghost">
      Settings
    </V2Button.Root>,
  );
  const link = screen.getByRole('link', { name: 'Settings' });

  expect(link.getAttribute('href')).toBe("https://example.com/settings");
  expect(link.className).toContain('text-text-sub-600');
});

test('buttonClasses gives other elements the same look', () => {
  expect(V2Button.buttonClasses({ variant: 'error', mode: 'lighter', size: 'small' })).toContain('bg-red-alpha-10');
  expect(V2Button.buttonClasses({ variant: 'error', mode: 'lighter', size: 'small' })).toContain('h-9');
});

// v2 uses tailwind-variants/lite, which never merges. `cn` must be the step
// that drops conflicting classes, including CoreUI's typography scale.
test('cn resolves conflicts between the variant classes and className', () => {
  render(
    <V2Button.Root className="h-12 text-label-md bg-bg-strong-950">
      Big
    </V2Button.Root>,
  );
  const classes = screen.getByRole('button', { name: 'Big' }).className.split(' ');

  expect(classes).toContain('h-12');
  expect(classes).not.toContain('h-10');
  expect(classes).toContain('text-label-md');
  expect(classes).not.toContain('text-label-sm');
  expect(classes).toContain('bg-bg-strong-950');
  expect(classes).not.toContain('bg-primary-base');
});

test('the install steps list tailwind-variants for button', async () => {
  const { getInstallInfo } = await import('@/lib/v2-installation');
  const { packages } = await getInstallInfo('button');
  expect(packages).toEqual(['@ui-sdk/react', '@ui-sdk/core', 'tailwind-variants']);
});
