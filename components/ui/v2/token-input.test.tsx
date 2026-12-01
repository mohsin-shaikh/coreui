import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';
import TokenInputDemo from '@/components/demos/v2/token-input-demo';
import * as TokenInput from '@/components/ui/v2/token-input';

const agent = createAgent();
const file = { id: 'file', type: 'file', value: 'readme.md', label: 'Readme' };
Range.prototype.getBoundingClientRect = () => new DOMRect();
Range.prototype.getClientRects = () => [] as unknown as DOMRectList;

test('demo has a named multiline editor, two styled chips, named actions, and no preview initially', () => {
  render(<TokenInputDemo />);
  const editor = screen.getByRole('textbox', { name: 'Message with references' });
  expect(editor.getAttribute('contenteditable')).toBe('true'); expect(editor.getAttribute('aria-multiline')).toBe('true');
  expect(editor.querySelectorAll('[data-slot="token-input-token"]')).toHaveLength(2);
  expect(editor.textContent).toContain('launch-checklist.md'); expect(editor.textContent).toContain('Ada Lovelace');
  expect(editor.getAttribute('aria-describedby')?.split(' ').every((id) => document.getElementById(id)?.textContent)).toBe(true);
  for (const name of ['Preview message', 'Reset message']) expect(screen.getByRole('button', { name }).hasAttribute('aria-disabled')).toBe(false);
  expect(screen.getByRole('status', { name: 'Message preview' }).textContent).toBe('No message preview yet.');
});

test('demo preview button and Enter show readable text; reset restores the draft and clears the preview', async () => {
  const user = userEvent.setup(); render(<TokenInputDemo />);
  await user.click(screen.getByRole('button', { name: 'Preview message' }));
  expect(screen.getByRole('status', { name: 'Message preview' }).textContent).toBe('Review launch-checklist.md with Ada Lovelace.');
  await user.click(screen.getByRole('button', { name: 'Reset message' }));
  expect(screen.getByRole('status', { name: 'Message preview' }).textContent).toBe('No message preview yet.');
  await user.click(screen.getByRole('textbox', { name: 'Message with references' })); await user.keyboard('{Enter}');
  expect(screen.getByRole('status', { name: 'Message preview' }).textContent).toContain('Review launch-checklist.md');
});

test('remove affordance edits the controlled demo and returns focus to the editor, then reset restores chips', async () => {
  const user = userEvent.setup(); render(<TokenInputDemo />);
  const editor = screen.getByRole('textbox', { name: 'Message with references' });
  editor.tabIndex = 0;
  const remove = editor.querySelector<HTMLElement>('[data-slot="token-input-token-remove"]')!;
  expect(remove.getAttribute('aria-hidden')).toBe('true');
  await user.click(editor); await user.click(remove); expect(editor.querySelectorAll('[data-slot="token-input-token"]')).toHaveLength(1); expect(document.activeElement).toBe(editor);
  await user.click(screen.getByRole('button', { name: 'Preview message' })); expect(screen.getByRole('status', { name: 'Message preview' }).textContent).not.toContain('launch-checklist.md');
  await user.click(screen.getByRole('button', { name: 'Reset message' })); expect(editor.querySelectorAll('[data-slot="token-input-token"]')).toHaveLength(2);
});

test('controller preserves structured values, serialization, undo/redo, token updates, and native form submission', async () => {
  const controller = TokenInput.createTokenInputController(); const changed = vi.fn();
  render(<form data-testid="form"><TokenInput.Root controller={controller} defaultValue={['Read ', file]} name="prompt" onValueChange={changed}><TokenInput.Editor aria-label="Prompt" /></TokenInput.Root></form>);
  expect(controller.getLabel()).toBe('Read Readme'); expect(new FormData(screen.getByTestId('form') as HTMLFormElement).get('prompt')).toBe(controller.getText());
  await act(async () => { controller.insert(' now', { at: 'end' }); }); expect(controller.getLabel()).toBe('Read Readme now');
  await act(async () => { controller.undo(); }); expect(controller.getLabel()).toBe('Read Readme');
  await act(async () => { controller.redo(); }); expect(controller.getLabel()).toBe('Read Readme now');
  await act(async () => { controller.updateToken('file', { label: 'README', status: 'unresolved' }); }); expect(screen.getByText('README').hasAttribute('data-unresolved')).toBe(true);
  await act(async () => { controller.removeToken('file'); }); expect(controller.getLabel()).toBe('Read  now');
  await act(async () => { controller.clear(); }); expect(controller.getValue()).toEqual([]); expect(changed).toHaveBeenCalled();
});

test('Backspace selects then removes an adjacent token and Delete removes a token after the caret', async () => {
  const user = userEvent.setup(); const controller = TokenInput.createTokenInputController();
  render(<TokenInput.Root controller={controller} defaultValue={[file]} tokenDeletion="select"><TokenInput.Editor aria-label="References" /></TokenInput.Root>);
  await act(async () => { controller.focus({ at: 'end' }); }); await user.keyboard('{Backspace}');
  expect(document.querySelector('[data-slot="token-input-token"]')?.hasAttribute('data-selected')).toBe(true); expect(controller.getValue()).toHaveLength(1);
  await user.keyboard('{Backspace}'); expect(controller.getValue()).toEqual([]);
  await act(async () => { controller.setValue([file]); }); await act(async () => { controller.focus({ at: 'start' }); });
  await user.keyboard('{Delete}{Delete}'); expect(controller.getValue()).toEqual([]);
});

test('disabled and readonly editors keep token state and refuse token removal; cancellation refuses controller writes', async () => {
  const user = userEvent.setup(); const controller = TokenInput.createTokenInputController();
  const view = render(<TokenInput.Root controller={controller} defaultValue={[file]} readOnly name="ref"><TokenInput.Editor aria-label="Locked reference" /></TokenInput.Root>);
  const editor = screen.getByRole('textbox', { name: 'Locked reference' }); expect(editor.getAttribute('aria-readonly')).toBe('true');
  await user.click(editor.querySelector<HTMLElement>('[data-slot="token-input-token-remove"]')!); expect(controller.getLabel()).toBe('Readme');
  view.rerender(<TokenInput.Root controller={controller} defaultValue={[file]} disabled name="ref"><TokenInput.Editor aria-label="Locked reference" /></TokenInput.Root>);
  expect(editor.getAttribute('aria-disabled')).toBe('true'); expect(editor.getAttribute('contenteditable')).toBe('false');
  view.unmount(); render(<TokenInput.Root controller={controller} defaultValue={[file]} onValueChange={(_, details) => details.cancel()}><TokenInput.Editor aria-label="Cancellable" /></TokenInput.Root>);
  await act(async () => { expect(controller.clear()).toBe(false); }); expect(controller.getLabel()).toBe('Readme');
});

test('required empty editor prevents form submission and defaultValue returns on reset', async () => {
  const controller = TokenInput.createTokenInputController(); const submitted = vi.fn((event: React.SubmitEvent<HTMLFormElement>) => event.preventDefault());
  render(<form onSubmit={submitted} data-testid="required-form"><TokenInput.Root required name="prompt" controller={controller} defaultValue={['Initial']}><TokenInput.Editor aria-label="Required prompt" /></TokenInput.Root><button type="submit">Submit prompt</button></form>);
  await act(async () => { controller.clear(); }); fireEvent.click(screen.getByRole('button', { name: 'Submit prompt' })); expect(submitted).not.toHaveBeenCalled();
  fireEvent.reset(screen.getByTestId('required-form')); await waitFor(() => expect(controller.getLabel()).toBe('Initial'));
});

test('parts preserve refs, custom rendering, functional styles/classes/children, placeholder, and SSR', () => {
  const ref = createRef<HTMLDivElement>();
  render(<TokenInput.Root defaultValue={[file]} renderToken={() => <TokenInput.Token className={(state) => state.token.type === 'file' ? 'custom-token' : ''}>{(state) => <>{state.token.label}<TokenInput.TokenRemove className={() => 'custom-remove'}><span>×</span></TokenInput.TokenRemove></>}</TokenInput.Token>}><TokenInput.Editor ref={ref} aria-label="Custom prompt" className={(state) => state.empty ? 'empty' : 'filled'} style={() => ({ color: 'red' })} render={<div data-custom="editor" />} /></TokenInput.Root>);
  expect(ref.current?.classList.contains('filled')).toBe(true); expect(ref.current?.style.color).toBe('red'); expect(ref.current?.getAttribute('data-custom')).toBe('editor'); expect(screen.getByText('Readme').classList.contains('custom-token')).toBe(true);
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<TokenInput.Root><TokenInput.Editor aria-label="Server prompt" placeholder="Write here" /></TokenInput.Root>);
  expect(host.querySelector('[role="textbox"]')?.getAttribute('aria-placeholder')).toBe('Write here'); expect(host.querySelector('[data-empty]')).toBeTruthy();
});

test('agent finds the demo editor and actions, edits its structured value, previews, and resets', async () => {
  render(<TokenInputDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  expect(entries.map((entry) => entry.label)).toEqual(expect.arrayContaining(['Message with references', 'Preview message', 'Reset message']));
  const change = await agent.act({ steps: [{ ref: 'Message with references', action: 'setValue', args: [['Agent draft ', file]] }] }); expect(change.ok, change.error?.message).toBe(true);
  const preview = await agent.act({ steps: [{ ref: 'Preview message', action: 'press' }] }); expect(preview.ok, preview.error?.message).toBe(true); expect(screen.getByRole('status', { name: 'Message preview' }).textContent).toBe('Agent draft Readme');
  const reset = await agent.act({ steps: [{ ref: 'Reset message', action: 'press' }] }); expect(reset.ok, reset.error?.message).toBe(true); expect(screen.getByRole('textbox', { name: 'Message with references' }).textContent).toContain('launch-checklist.md');
});
