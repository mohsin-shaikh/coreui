import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import ProgressBarDemo from '@/components/demos/v2/progress-bar-demo';
import * as ProgressBar from '@/components/ui/v2/progress-bar';

const agent = createAgent();

function upload() {
  return screen.getByRole('progressbar', { name: 'Uploading files' });
}

test('the demo names every progress bar and distinguishes known, complete, and unknown progress', () => {
  render(<ProgressBarDemo />);

  expect(screen.getAllByRole('progressbar')).toHaveLength(5);
  expect(upload().getAttribute('aria-valuenow')).toBe('40');
  expect(upload().getAttribute('aria-valuetext')).toBe('40%');
  expect(screen.getByRole('progressbar', { name: 'Validating files' }).getAttribute('aria-valuenow')).toBe('65');
  expect(screen.getByRole('progressbar', { name: 'Upload paused' }).getAttribute('aria-valuenow')).toBe('30');
  expect(screen.getByRole('progressbar', { name: 'Backup complete' }).hasAttribute('data-complete')).toBe(true);

  const unknown = screen.getByRole('progressbar', { name: 'Connecting to server' });
  expect(unknown.hasAttribute('aria-valuenow')).toBe(false);
  expect(unknown.hasAttribute('data-indeterminate')).toBe(true);
  expect(unknown.querySelector('[data-slot="progress-indicator"]')?.hasAttribute('data-indeterminate')).toBe(true);
});

test('advance stops at completion and reset re-enables the demo', async () => {
  const user = userEvent.setup();
  render(<ProgressBarDemo />);
  const advance = screen.getByRole('button', { name: 'Advance upload' });
  expect(advance.hasAttribute('aria-disabled')).toBe(false);

  for (const expected of [60, 80, 100]) {
    await user.click(advance);
    expect(upload().getAttribute('aria-valuenow')).toBe(String(expected));
    expect(upload().querySelector('[data-slot="progress-value"]')?.textContent).toBe(`${expected}%`);
  }
  expect(upload().hasAttribute('data-complete')).toBe(true);
  expect(advance.getAttribute('aria-disabled')).toBe('true');
  expect(document.activeElement).toBe(advance);
  await user.click(advance);
  expect(upload().getAttribute('aria-valuenow')).toBe('100');

  await user.click(screen.getByRole('button', { name: 'Reset upload' }));
  expect(upload().getAttribute('aria-valuenow')).toBe('0');
  expect(upload().hasAttribute('data-progressing')).toBe(true);
  expect(advance.hasAttribute('aria-disabled')).toBe(false);
});

test('the demo buttons work with Space and Enter and the progress display adds no tab stop', async () => {
  const user = userEvent.setup();
  render(<ProgressBarDemo />);

  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Advance upload' }));
  await user.keyboard(' ');
  expect(upload().getAttribute('aria-valuenow')).toBe('60');
  await user.keyboard('{Enter}');
  expect(upload().getAttribute('aria-valuenow')).toBe('80');

  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Reset upload' }));
  await user.keyboard('{Enter}');
  expect(upload().getAttribute('aria-valuenow')).toBe('0');
});

test('custom bounds update the fill, accessible value, and state-based classes', () => {
  function Bounded({ value }: { value: number }) {
    return (
      <ProgressBar.Root value={value} min={20} max={60} aria-label="Processing items" color="green">
        <ProgressBar.Value />
        <ProgressBar.Track>
          <ProgressBar.Indicator className={({ status }) => status === 'complete' ? 'opacity-50' : ''} />
        </ProgressBar.Track>
      </ProgressBar.Root>
    );
  }
  const { rerender } = render(<Bounded value={40} />);
  const root = screen.getByRole('progressbar', { name: 'Processing items' });
  const fill = root.querySelector<HTMLElement>('[data-slot="progress-indicator"]')!;
  expect(root.getAttribute('aria-valuemin')).toBe('20');
  expect(root.getAttribute('aria-valuemax')).toBe('60');
  expect(fill.style.width).toBe('50%');
  expect(root.querySelector('[data-slot="progress-value"]')?.textContent).toBe('50%');
  expect(root.hasAttribute('color')).toBe(false);

  rerender(<Bounded value={90} />);
  expect(root.getAttribute('aria-valuenow')).toBe('60');
  expect(fill.style.width).toBe('100%');
  expect(fill.classList.contains('opacity-50')).toBe(true);

  rerender(<Bounded value={-10} />);
  expect(root.getAttribute('aria-valuenow')).toBe('20');
  expect(fill.style.width).toBe('0%');
});

test('custom value text is shared with screen readers without announcing the visible value twice', () => {
  render(
    <ProgressBar.Root
      value={3}
      max={12}
      format={(value) => `${value} of 12`}
      getValueLabel={(value) => `${value} of 12 files copied`}
    >
      <ProgressBar.Label>Copying files</ProgressBar.Label>
      <ProgressBar.Value />
      <ProgressBar.Track><ProgressBar.Indicator /></ProgressBar.Track>
    </ProgressBar.Root>,
  );

  const root = screen.getByRole('progressbar', { name: 'Copying files' });
  expect(root.getAttribute('aria-valuetext')).toBe('3 of 12 files copied');
  const value = root.querySelector('[data-slot="progress-value"]')!;
  expect(value.textContent).toBe('3 of 12');
  expect(value.getAttribute('aria-hidden')).toBe('true');
});

test('an agent can find the demo controls and advance and reset progress', async () => {
  render(<ProgressBarDemo />);
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
  const labels = components.map((entry) => entry.label);
  for (const label of [
    'Uploading files',
    'Advance upload',
    'Reset upload',
    'Validating files',
    'Upload paused',
    'Backup complete',
    'Connecting to server',
  ]) {
    expect(labels).toContain(label);
  }

  const advance = await agent.act({ steps: [{ ref: 'Advance upload', action: 'press' }] });
  expect(advance).toMatchObject({ ok: true });
  expect(upload().getAttribute('aria-valuenow')).toBe('60');

  const reset = await agent.act({ steps: [{ ref: 'Reset upload', action: 'press' }] });
  expect(reset).toMatchObject({ ok: true });
  expect(upload().getAttribute('aria-valuenow')).toBe('0');
});
