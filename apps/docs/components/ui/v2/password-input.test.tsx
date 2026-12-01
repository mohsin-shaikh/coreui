import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import PasswordInputDemo from '@/components/demos/v2/password-input-demo';
import * as PasswordInput from '@/components/ui/v2/password-input';

const agent = createAgent();
const passwordInput = () => screen.findByLabelText<HTMLInputElement>(/^Create password/);

test('demo uses a named native password input with description, autocomplete, and toggle semantics', async () => {
  const user = userEvent.setup();
  render(<PasswordInputDemo />);
  const input = await passwordInput();
  const toggle = screen.getByRole<HTMLButtonElement>('button', { name: 'Show password' });
  expect(input.type).toBe('password');
  expect(input.name).toBe('password');
  expect(input.required).toBe(true);
  expect(input.autocomplete).toBe('new-password');
  expect(input.pattern).toBe('.{8,}');
  expect(input.getAttribute('aria-describedby')).toBe(screen.getByText('Use at least 8 characters. This example does not save your password.').id);
  expect(input.hasAttribute('aria-disabled')).toBe(false);
  expect(input.hasAttribute('data-invalid')).toBe(false);
  expect(toggle.hasAttribute('aria-disabled')).toBe(false);
  expect(toggle.type).toBe('button');
  expect(toggle.getAttribute('aria-pressed')).toBe('false');
  expect(toggle.getAttribute('aria-controls')).toBe(input.id);
  expect(toggle.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  expect(screen.getByText('*').getAttribute('aria-hidden')).toBe('true');
  await user.click(screen.getByText('Create password'));
  expect(document.activeElement).toBe(input);
});

test('pointer and keyboard toggles preserve selection and use a stable accessible name', async () => {
  const user = userEvent.setup();
  render(<PasswordInputDemo />);
  const input = await passwordInput();
  const toggle = screen.getByRole('button', { name: 'Show password' });
  await user.type(input, 'Example-42');
  input.setSelectionRange(2, 6);
  expect(toggle.querySelectorAll('path')).toHaveLength(1);
  await user.click(toggle);
  expect(input.type).toBe('text');
  expect(screen.getByRole('textbox', { name: 'Create password' })).toBe(input);
  expect(toggle.getAttribute('aria-pressed')).toBe('true');
  expect(toggle.hasAttribute('data-visible')).toBe(true);
  expect(toggle.querySelectorAll('path')).toHaveLength(2);
  expect(document.activeElement).toBe(input);
  expect([input.selectionStart, input.selectionEnd]).toEqual([2, 6]);
  await user.click(toggle);
  expect(input.type).toBe('password');
  expect([input.selectionStart, input.selectionEnd]).toEqual([2, 6]);
  await user.tab();
  expect(document.activeElement).toBe(toggle);
  await user.keyboard(' ');
  expect(input.type).toBe('text');
  expect(document.activeElement).toBe(toggle);
  await user.keyboard('{Enter}');
  expect(input.type).toBe('password');
  expect(toggle.getAttribute('aria-pressed')).toBe('false');
  expect(document.activeElement).toBe(toggle);
  expect(screen.getByRole('status', { name: 'Password result' }).textContent).toBe('');
});

test('required and pattern validation connect errors, then Enter submits and hides the password', async () => {
  const user = userEvent.setup();
  render(<PasswordInputDemo />);
  const input = await passwordInput();
  expect(screen.queryByText('Enter a password.', { selector: '[data-slot="field-error"]' })).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Check password' }));
  const missing = await screen.findByText('Enter a password.', { selector: '[data-slot="field-error"]' });
  expect(input.getAttribute('aria-invalid')).toBe('true');
  expect(input.getAttribute('aria-describedby')?.split(' ')).toContain(missing.id);
  expect(document.activeElement).toBe(input);
  await user.type(input, 'short');
  const pattern = await screen.findByText('Use at least 8 characters.', { selector: '[data-slot="field-error"]' });
  expect(input.getAttribute('aria-describedby')?.split(' ')).toContain(pattern.id);
  expect(screen.queryByText('Enter a password.', { selector: '[data-slot="field-error"]' })).toBeNull();
  expect(screen.getByRole('status', { name: 'Password result' }).textContent).toBe('');
  await user.clear(input);
  await user.type(input, 'Example-42');
  await user.click(screen.getByRole('button', { name: 'Show password' }));
  expect(input.type).toBe('text');
  await user.keyboard('{Enter}');
  expect(screen.getByRole('status', { name: 'Password result' }).textContent).toBe('Password meets the example requirements.');
  expect(input.type).toBe('password');
  expect(input.getAttribute('aria-invalid')).toBeNull();
  expect(screen.queryByText('Use at least 8 characters.', { selector: '[data-slot="field-error"]' })).toBeNull();
  expect(new FormData(input.form!).get('password')).toBe('Example-42');
  expect(screen.getByRole('status', { name: 'Password result' }).textContent).not.toContain('Example-42');
});

test('reset restores defaults, hides visible fields, and clears validation and the demo result', async () => {
  const user = userEvent.setup();
  render(<PasswordInputDemo />);
  const input = await passwordInput();
  await user.type(input, 'Example-42');
  await user.click(screen.getByRole('button', { name: 'Check password' }));
  await user.click(screen.getByRole('button', { name: 'Show password' }));
  await user.click(screen.getByRole('button', { name: 'Show access code' }));
  await user.click(screen.getByRole('button', { name: 'Reset password' }));
  await waitFor(() => expect(input.value).toBe(''));
  expect(input.type).toBe('password');
  const access = screen.getByLabelText<HTMLInputElement>('Shared access code');
  expect(access.type).toBe('password');
  expect(access.value).toBe('demo-access-42');
  expect(screen.getByRole('status', { name: 'Password result' }).textContent).toBe('');
  await user.click(screen.getByRole('button', { name: 'Check password' }));
  await screen.findByText('Enter a password.', { selector: '[data-slot="field-error"]' });
  await user.click(screen.getByRole('button', { name: 'Reset password' }));
  await waitFor(() => expect(screen.queryByText('Enter a password.', { selector: '[data-slot="field-error"]' })).toBeNull());
  expect(input.hasAttribute('aria-invalid')).toBe(false);
});

test('read-only fields can be revealed and submitted while disabled fields and toggles remain unavailable', async () => {
  const user = userEvent.setup();
  render(<PasswordInputDemo />);
  const access = await screen.findByLabelText<HTMLInputElement>('Shared access code');
  const managed = screen.getByLabelText<HTMLInputElement>('Managed password');
  const disabledToggle = screen.getByRole<HTMLButtonElement>('button', { name: 'Show managed password' });
  expect(access.readOnly).toBe(true);
  await user.click(access);
  expect(document.activeElement).toBe(access);
  await user.keyboard('changed');
  expect(access.value).toBe('demo-access-42');
  await user.click(screen.getByRole('button', { name: 'Show access code' }));
  expect(access.type).toBe('text');
  await user.click(screen.getByRole('button', { name: 'Show access code' }));
  expect(access.type).toBe('password');
  expect(managed.disabled).toBe(true);
  expect(disabledToggle.disabled).toBe(true);
  expect(managed.closest('[data-slot="password-input"]')?.hasAttribute('data-disabled')).toBe(true);
  await user.click(disabledToggle);
  expect(managed.type).toBe('password');
  await user.click(screen.getByText('Managed password'));
  expect(document.activeElement).not.toBe(managed);
  await user.tab();
  expect(document.activeElement).not.toBe(managed);
  expect(document.activeElement).not.toBe(disabledToggle);
  const data = new FormData(access.form!);
  expect(data.get('access-code')).toBe('demo-access-42');
  expect(data.has('managed-password')).toBe(false);
});

test('custom elements, refs, state classes, and children preserve native behavior', async () => {
  const user = userEvent.setup();
  const rootRef = createRef<HTMLElement>();
  const controlRef = createRef<HTMLInputElement>();
  const toggleRef = createRef<HTMLButtonElement>();
  render(
    <PasswordInput.Root render={<section ref={rootRef} />} className={(state) => state.visible ? 'root-visible' : 'root-hidden'}>
      {(state) => <>
        <PasswordInput.Control aria-label="Custom password" ref={controlRef} className={(control) => control.filled ? 'control-filled' : 'control-empty'} />
        <PasswordInput.Toggle ref={toggleRef} className={(toggle) => toggle.visible ? 'toggle-visible' : 'toggle-hidden'} render={(props, toggle) => <button {...props} title={toggle.visible ? 'Visible' : 'Hidden'} />}>
          {(toggle) => toggle.visible ? 'Hide' : 'Show'}
        </PasswordInput.Toggle>
        <span className="sr-only">{state.filled ? 'Filled' : 'Empty'}</span>
      </>}
    </PasswordInput.Root>,
  );
  const input = screen.getByLabelText<HTMLInputElement>('Custom password');
  expect(rootRef.current?.tagName).toBe('SECTION');
  expect(controlRef.current).toBe(input);
  expect(input.autocomplete).toBe('current-password');
  expect(controlRef.current?.classList.contains('control-empty')).toBe(true);
  expect(rootRef.current?.classList.contains('root-hidden')).toBe(true);
  expect(toggleRef.current?.classList.contains('toggle-hidden')).toBe(true);
  await user.type(input, 'example');
  expect(controlRef.current?.classList.contains('control-filled')).toBe(true);
  expect(screen.getByText('Filled')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Show password' }));
  expect(rootRef.current?.classList.contains('root-visible')).toBe(true);
  expect(toggleRef.current?.classList.contains('toggle-visible')).toBe(true);
  expect(toggleRef.current?.title).toBe('Visible');
  expect(toggleRef.current?.textContent).toBe('Hide');
  expect(input.type).toBe('text');
});

test('controlled values, visibility, callbacks, and controllers support cancellation and programmatic changes', async () => {
  const user = userEvent.setup();
  const controller = PasswordInput.createPasswordInputController();
  const onVisibility = vi.fn();
  const onValue = vi.fn();
  let allowVisible = false;
  function Controlled() {
    const [value, setValue] = useState('example');
    const [visible, setVisible] = useState(false);
    return (
      <PasswordInput.Root controller={controller} value={value} visible={visible}
        onValueChange={(next, details) => { onValue(next, details); if (next === 'blocked') details.cancel(); else setValue(next); }}
        onVisibleChange={(next, details) => { onVisibility(next, details); if (next && !allowVisible) details.cancel(); else setVisible(next); }}>
        <PasswordInput.Control aria-label="Controlled password" />
        <PasswordInput.Toggle />
      </PasswordInput.Root>
    );
  }
  render(<Controlled />);
  const input = screen.getByLabelText<HTMLInputElement>('Controlled password');
  await user.click(screen.getByRole('button', { name: 'Show password' }));
  expect(input.type).toBe('password');
  expect(onVisibility).toHaveBeenLastCalledWith(true, expect.objectContaining({ reason: 'toggle-press' }));
  allowVisible = true;
  await user.click(screen.getByRole('button', { name: 'Show password' }));
  expect(input.type).toBe('text');
  act(() => { controller.setValue('replacement'); });
  expect(input.value).toBe('replacement');
  expect(onValue).toHaveBeenLastCalledWith('replacement', expect.objectContaining({ reason: 'imperative' }));
  act(() => { expect(controller.setValue('blocked')).toBe(false); });
  expect(input.value).toBe('replacement');
  act(() => { controller.setVisible(false); });
  expect(input.type).toBe('password');
  act(() => { controller.toggleVisible(); });
  expect(input.type).toBe('text');
  act(() => { controller.clear(); controller.focus(); });
  expect(input.value).toBe('');
  expect(document.activeElement).toBe(input);
});

test('server markup preserves the native password type, form value, autocomplete, and toggle state', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(
    <PasswordInput.Root name="password" defaultValue="server-example" required>
      <PasswordInput.Control aria-label="Password" />
      <PasswordInput.Toggle />
    </PasswordInput.Root>,
  );
  const input = host.querySelector('input')!;
  const toggle = host.querySelector('button')!;
  expect(input.type).toBe('password');
  expect(input.name).toBe('password');
  expect(input.value).toBe('server-example');
  expect(input.required).toBe(true);
  expect(input.autocomplete).toBe('current-password');
  expect(toggle.type).toBe('button');
  expect(toggle.getAttribute('aria-pressed')).toBe('false');
  expect(toggle.getAttribute('aria-controls')).toBe(input.id);
  expect(toggle.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
});

test('agents can fill and reveal passwords while snapshots stay redacted, then validate and reset the demo', async () => {
  render(<PasswordInputDemo />);
  const input = await passwordInput();
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = components.map((entry) => entry.label);
  for (const label of ['Create password', 'Shared access code', 'Managed password', 'Check password', 'Reset password']) expect(labels).toContain(label);
  expect(JSON.stringify(components)).not.toContain('demo-access-42');
  expect(JSON.stringify(components)).not.toContain('managed-example');
  expect(components.find((entry) => entry.label === 'Managed password')?.actions).toEqual([]);
  expect(components.find((entry) => entry.label === 'Shared access code')?.actions).toEqual([]);
  expect(await agent.act({ steps: [
    { ref: 'Create password', action: 'setValue', args: ['short'] },
    { ref: 'Check password', action: 'press' },
  ] })).toMatchObject({ ok: true });
  await screen.findByText('Use at least 8 characters.', { selector: '[data-slot="field-error"]' });
  expect(screen.getByRole('status', { name: 'Password result' }).textContent).toBe('');
  const result = await agent.act({ steps: [
    { ref: 'Create password', action: 'setValue', args: ['Agent-example-42'] },
    { ref: 'Create password', action: 'setVisible', args: [true] },
  ] });
  expect(result).toMatchObject({ ok: true });
  expect(JSON.stringify(result)).not.toContain('Agent-example-42');
  expect(input.value).toBe('Agent-example-42');
  expect(input.type).toBe('text');
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Show access code' }));
  expect(screen.getByLabelText<HTMLInputElement>('Shared access code').type).toBe('text');
  expect(JSON.stringify(agent.snapshot())).not.toContain('Agent-example-42');
  expect(JSON.stringify(agent.snapshot())).not.toContain('demo-access-42');
  expect(await agent.act({ steps: [{ ref: 'Check password', action: 'press' }] })).toMatchObject({ ok: true });
  expect(screen.getByRole('status', { name: 'Password result' }).textContent).toBe('Password meets the example requirements.');
  expect(input.type).toBe('password');
  expect(await agent.act({ steps: [{ ref: 'Reset password', action: 'press' }] })).toMatchObject({ ok: true });
  expect(input.value).toBe('');
  expect(screen.getByRole('status', { name: 'Password result' }).textContent).toBe('');
});
