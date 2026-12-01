import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import ProgressCircleDemo from '@/components/demos/v2/progress-circle-demo';
import * as ProgressCircle from '@/components/ui/v2/progress-circle';

const agent = createAgent();

function upload() {
  return screen.getByRole('progressbar', { name: 'Uploading files' });
}

function arc(root = upload()) {
  return root.querySelector('circle[pathLength]');
}

test('the demo names every circle and keeps the visible percentage and arc in sync', () => {
  render(<ProgressCircleDemo />);
  expect(screen.getAllByRole('progressbar')).toHaveLength(7);
  expect(upload().getAttribute('aria-valuenow')).toBe('50');
  expect(upload().getAttribute('aria-valuetext')).toBe('50%');
  expect(arc()?.getAttribute('stroke-dashoffset')).toBe('50');
  expect(upload().querySelector('[data-slot="progress-value"]')?.textContent).toBe('50%');
  expect(upload().querySelector('[data-slot="progress-value"]')?.getAttribute('aria-hidden')).toBe('true');
  expect(upload().querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
});

test('advance completes the ring, keeps button focus, and reset removes the zero-percent arc', async () => {
  const user = userEvent.setup();
  render(<ProgressCircleDemo />);
  const advance = screen.getByRole('button', { name: 'Advance upload' });
  expect(advance.hasAttribute('aria-disabled')).toBe(false);

  await user.click(advance);
  expect(upload().getAttribute('aria-valuenow')).toBe('75');
  expect(arc()?.getAttribute('stroke-dashoffset')).toBe('25');
  await user.click(advance);
  expect(upload().hasAttribute('data-complete')).toBe(true);
  expect(arc()?.getAttribute('stroke-dashoffset')).toBe('0');
  expect(advance.getAttribute('aria-disabled')).toBe('true');
  expect(document.activeElement).toBe(advance);
  await user.click(advance);
  expect(upload().getAttribute('aria-valuenow')).toBe('100');

  await user.click(screen.getByRole('button', { name: 'Reset upload' }));
  expect(upload().getAttribute('aria-valuenow')).toBe('0');
  expect(arc()).toBeNull();
  expect(upload().querySelector('[data-slot="progress-value"]')?.textContent).toBe('0%');
  expect(advance.hasAttribute('aria-disabled')).toBe(false);
});

test('indeterminate mode has a quarter-ring and no claimed percentage, and can resume or reset', async () => {
  const user = userEvent.setup();
  render(<ProgressCircleDemo />);
  const toggle = screen.getByRole('button', { name: 'Toggle indeterminate' });

  await user.click(toggle);
  expect(upload().hasAttribute('data-indeterminate')).toBe(true);
  expect(upload().hasAttribute('aria-valuenow')).toBe(false);
  expect(upload().querySelector('[data-slot="progress-value"]')?.textContent).toBe('');
  expect(arc()?.getAttribute('stroke-dashoffset')).toBe('75');
  const advance = screen.getByRole('button', { name: 'Advance upload' });
  expect(advance.getAttribute('aria-disabled')).toBe('true');
  await user.click(advance);
  expect(upload().hasAttribute('data-indeterminate')).toBe(true);

  await user.click(toggle);
  expect(upload().hasAttribute('data-indeterminate')).toBe(false);
  expect(upload().getAttribute('aria-valuenow')).toBe('50');
  await user.click(toggle);
  await user.click(screen.getByRole('button', { name: 'Reset upload' }));
  expect(upload().getAttribute('aria-valuenow')).toBe('0');
});

test('keyboard users can advance, reset, and toggle without tabbing through the circles', async () => {
  const user = userEvent.setup();
  render(<ProgressCircleDemo />);

  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Advance upload' }));
  await user.keyboard(' ');
  expect(upload().getAttribute('aria-valuenow')).toBe('75');
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Reset upload' }));
  await user.keyboard('{Enter}');
  expect(upload().getAttribute('aria-valuenow')).toBe('0');
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Toggle indeterminate' }));
  await user.keyboard(' ');
  expect(upload().hasAttribute('data-indeterminate')).toBe(true);
});

test('custom bounds clamp the SVG arc and accessible reading together', () => {
  const { rerender } = render(
    <ProgressCircle.Root aria-label="Processing files" value={3} min={1} max={5} />,
  );
  const root = screen.getByRole('progressbar', { name: 'Processing files' });
  expect(root.getAttribute('aria-valuemin')).toBe('1');
  expect(root.getAttribute('aria-valuemax')).toBe('5');
  expect(root.querySelector('[data-slot="progress-value"]')?.textContent).toBe('50%');
  expect(arc(root)?.getAttribute('stroke-dashoffset')).toBe('50');

  rerender(<ProgressCircle.Root aria-label="Processing files" value={20} min={1} max={5} />);
  expect(root.getAttribute('aria-valuenow')).toBe('5');
  expect(arc(root)?.getAttribute('stroke-dashoffset')).toBe('0');

  rerender(<ProgressCircle.Root aria-label="Processing files" value={-10} min={1} max={5} />);
  expect(root.getAttribute('aria-valuenow')).toBe('1');
  expect(arc(root)).toBeNull();
});

test('all six sizes keep the stroke inside the SVG bounds', () => {
  render(<ProgressCircleDemo />);
  for (const size of [80, 72, 64, 56, 48, 44]) {
    const root = screen.getByRole('progressbar', { name: `Upload at ${size} pixels` });
    expect(root.querySelector('svg')?.getAttribute('viewBox')).toBe(`0 0 ${size} ${size}`);
    for (const circle of root.querySelectorAll('circle')) {
      const radius = Number(circle.getAttribute('r'));
      const halfStroke = Number(circle.getAttribute('stroke-width')) / 2;
      const center = Number(circle.getAttribute('cx'));
      expect(radius).toBeGreaterThan(0);
      expect(center - radius - halfStroke).toBeCloseTo(0);
      expect(center + radius + halfStroke).toBeCloseTo(size);
    }
  }
});

test('custom center content, labels, formats, refs, and state-based classes are preserved', () => {
  const ref = createRef<HTMLDivElement>();
  const { rerender } = render(
    <ProgressCircle.Root
      ref={ref}
      value={3}
      max={12}
      getValueLabel={(value) => `${value} of 12 files copied`}
      className={({ percent }) => percent === 25 ? 'opacity-50' : ''}
    >
      <ProgressCircle.Label>Copying files</ProgressCircle.Label>
      <ProgressCircle.Value>3 / 12</ProgressCircle.Value>
    </ProgressCircle.Root>,
  );
  const root = screen.getByRole('progressbar', { name: 'Copying files' });
  expect(ref.current).toBe(root);
  expect(root.getAttribute('aria-valuetext')).toBe('3 of 12 files copied');
  expect(root.querySelector('[data-slot="progress-value"]')?.textContent).toBe('3 / 12');
  expect(root.classList.contains('opacity-50')).toBe(true);

  rerender(
    <ProgressCircle.Root aria-label="Backup" value={3} max={12} format={(value) => `${value}/12`} />,
  );
  expect(screen.getByRole('progressbar', { name: 'Backup' }).getAttribute('aria-valuetext')).toBe('3/12');
  expect(screen.getByText('3/12')).toBeTruthy();

  rerender(
    <ProgressCircle.Root aria-label="Backup" value={100}>
      {({ status }) => <ProgressCircle.Value>{status === 'complete' ? 'Done' : 'Working'}</ProgressCircle.Value>}
    </ProgressCircle.Root>,
  );
  expect(screen.getByText('Done')).toBeTruthy();
});

test('server markup includes the initial arc and value, and supports a ring without center text', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(<ProgressCircle.Root aria-label="Export" value={25} />);
  const root = host.querySelector('[role="progressbar"]')!;
  expect(root.getAttribute('aria-valuenow')).toBe('25');
  expect(root.querySelector('circle[pathLength]')?.getAttribute('stroke-dashoffset')).toBe('75');
  expect(root.textContent).toBe('25%');

  host.innerHTML = renderToStaticMarkup(<ProgressCircle.Root aria-label="Export" value={25}>{null}</ProgressCircle.Root>);
  expect(host.querySelector('[data-slot="progress-value"]')).toBeNull();
  expect(host.querySelector('circle[pathLength]')).toBeTruthy();
});

test('an agent can find every named circle and use the demo controls', async () => {
  render(<ProgressCircleDemo />);
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
  const labels = components.map((entry) => entry.label);
  for (const label of [
    'Uploading files', 'Advance upload', 'Reset upload', 'Toggle indeterminate',
    ...[80, 72, 64, 56, 48, 44].map((size) => `Upload at ${size} pixels`),
  ]) {
    expect(labels).toContain(label);
  }

  for (const [name, expected] of [
    ['Advance upload', '75'],
    ['Reset upload', '0'],
    ['Toggle indeterminate', null],
  ] as const) {
    const result = await agent.act({ steps: [{ ref: name, action: 'press' }] });
    expect(result).toMatchObject({ ok: true });
    expect(upload().getAttribute('aria-valuenow')).toBe(expected);
  }
});
