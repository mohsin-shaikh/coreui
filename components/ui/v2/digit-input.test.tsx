import { useState } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import DigitInputDemo from '@/components/demos/v2/digit-input-demo';
import * as DigitInput from '@/components/ui/v2/digit-input';

const agent = createAgent();

function codeInput() {
  return screen.getByRole<HTMLInputElement>('textbox', { name: 'Verification code' });
}

function FourSlots() {
  return (
    <DigitInput.Group>
      <DigitInput.Slot index={0} />
      <DigitInput.Slot index={1} />
      <DigitInput.Slot index={2} />
      <DigitInput.Slot index={3} />
    </DigitInput.Group>
  );
}

test('the demo has one named input with its hint, autofill, and numeric keyboard', async () => {
  const user = userEvent.setup();
  render(<DigitInputDemo />);

  expect(screen.getAllByRole('textbox')).toHaveLength(1);
  expect(codeInput().getAttribute('autocomplete')).toBe('one-time-code');
  expect(codeInput().getAttribute('inputmode')).toBe('numeric');
  expect(codeInput().getAttribute('aria-invalid')).toBeNull();
  expect(codeInput().validity.valueMissing).toBe(true);
  expect(document.getElementById(codeInput().getAttribute('aria-describedby')!)?.textContent)
    .toContain('four-digit code');

  await user.click(screen.getByText('Verification code'));
  expect(document.activeElement).toBe(codeInput());
});

test('typing fills the visible slots, filters letters, and Backspace edits the code', async () => {
  const user = userEvent.setup();
  const { container } = render(<DigitInputDemo />);

  await user.click(screen.getByText('Verification code'));
  await user.keyboard('1a2b3');
  expect(codeInput().value).toBe('123');
  expect(Array.from(container.querySelectorAll('[data-slot="otp-input-slot"]'), (slot) => slot.textContent))
    .toEqual(['1', '2', '3', '']);

  await user.keyboard('{Backspace}');
  expect(codeInput().value).toBe('12');
});

test('a pasted code strips separators and submits as a single value', async () => {
  const user = userEvent.setup();
  render(<form aria-label="Verify"><DigitInputDemo /></form>);

  await user.click(screen.getByText('Verification code'));
  await user.paste('12-34');

  expect(codeInput().value).toBe('1234');
  expect(codeInput().checkValidity()).toBe(true);
  const form = screen.getByRole('form', { name: 'Verify' }) as HTMLFormElement;
  expect([...new FormData(form)]).toEqual([['code', '1234']]);
});

test('partial defaults are invalid and form reset restores the starting code', async () => {
  const user = userEvent.setup();
  render(
    <form>
      <DigitInput.Root aria-label="Verification code" name="code" defaultValue="12" required>
        <FourSlots />
      </DigitInput.Root>
      <button type="reset">Reset</button>
    </form>,
  );

  expect(codeInput().checkValidity()).toBe(false);
  await user.click(codeInput());
  await user.keyboard('{ControlOrMeta>}a{/ControlOrMeta}');
  await user.paste('5678');
  expect(codeInput().checkValidity()).toBe(true);

  await user.click(screen.getByRole('button', { name: 'Reset' }));
  await waitFor(() => expect(codeInput().value).toBe('12'));
  expect(codeInput().checkValidity()).toBe(false);
});

test.each(['disabled', 'readOnly'] as const)('%s preserves the value and follows native form behavior', async (mode) => {
  const user = userEvent.setup();
  render(
    <form aria-label="Verify">
      <DigitInput.Root aria-label="Verification code" name="code" defaultValue="1234" {...{ [mode]: true }}>
        <FourSlots />
      </DigitInput.Root>
      <button type="button">Continue</button>
    </form>,
  );

  await user.tab();
  expect(document.activeElement).toBe(mode === 'disabled'
    ? screen.getByRole('button', { name: 'Continue' })
    : codeInput());
  await user.keyboard('9');
  expect(codeInput().value).toBe('1234');

  const form = screen.getByRole('form', { name: 'Verify' }) as HTMLFormElement;
  expect(new FormData(form).get('code')).toBe(mode === 'disabled' ? null : '1234');
});

test('controlled six-character codes update the parent and commit only when complete', async () => {
  const onCommit = vi.fn();
  function Controlled() {
    const [value, setValue] = useState('');
    return (
      <DigitInput.Root
        aria-label="Verification code"
        maxLength={6}
        value={value}
        onValueChange={setValue}
        onValueCommit={onCommit}
      >
        <DigitInput.Group>
          <DigitInput.Slot index={0} />
          <DigitInput.Slot index={1} />
          <DigitInput.Slot index={2} />
        </DigitInput.Group>
        <DigitInput.Separator />
        <DigitInput.Group>
          <DigitInput.Slot index={3} />
          <DigitInput.Slot index={4} />
          <DigitInput.Slot index={5} className={({ char }) => char ? 'font-bold' : ''} />
        </DigitInput.Group>
      </DigitInput.Root>
    );
  }

  const user = userEvent.setup();
  const { container } = render(<Controlled />);
  await user.click(codeInput());
  await user.keyboard('12345');
  expect(onCommit).not.toHaveBeenCalled();

  await user.keyboard('6');
  expect(codeInput().value).toBe('123456');
  expect(onCommit).toHaveBeenCalledExactlyOnceWith('123456', expect.any(Object));
  expect(container.querySelectorAll('[data-slot="otp-input-slot"]')[5].classList.contains('font-bold'))
    .toBe(true);
});

test('error state reaches the native input and preserves its error description', () => {
  const { rerender } = render(
    <>
      <DigitInput.Root aria-label="Verification code" hasError aria-describedby="code-error">
        <FourSlots />
      </DigitInput.Root>
      <p id="code-error">This code has expired.</p>
    </>,
  );
  expect(codeInput().getAttribute('aria-invalid')).toBe('true');
  expect(codeInput().getAttribute('aria-describedby')).toBe('code-error');

  rerender(
    <DigitInput.Root aria-label="Verification code" aria-invalid="true">
      <FourSlots />
    </DigitInput.Root>,
  );
  expect(codeInput().getAttribute('aria-invalid')).toBe('true');
});

test('an agent can find and fill the demo without exposing the code in its snapshot', async () => {
  render(<DigitInputDemo />);
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
  expect(components.map((entry) => entry.label)).toContain('Verification code');

  const result = await agent.act({
    steps: [{ ref: 'Verification code', action: 'setValue', args: ['4829'] }],
  });

  expect(result).toMatchObject({ ok: true });
  expect(codeInput().value).toBe('4829');
  expect(JSON.stringify(agent.snapshot())).not.toContain('4829');
});
