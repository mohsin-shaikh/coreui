import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';
import TriggerMenuDemo from '@/components/demos/v2/trigger-menu-demo';
import TokenInputDemo from '@/components/demos/v2/token-input-demo';
import * as TriggerMenu from '@/components/ui/v2/trigger-menu';

Object.defineProperty(HTMLElement.prototype, 'isContentEditable', { configurable: true, get() { return this.closest('[contenteditable]')?.getAttribute('contenteditable') === 'true'; } });
const agent = createAgent();
Range.prototype.getBoundingClientRect = () => new DOMRect();
Range.prototype.getClientRects = () => [] as unknown as DOMRectList;
// jsdom input events are untrusted; the SDK intentionally does not auto-open on programmatic edits.
async function openMatch(name: string) {
  const result = await agent.act({ steps: [{ ref: name, action: 'setOpen', args: [true] }] });
  expect(result.ok, result.error?.message).toBe(true);
}
const people = [{ value: 'ada', label: 'Ada Lovelace' }, { value: 'grace', label: 'Grace Hopper' }];

test('demo opens one styled popup for a typed match, shows groups/disabled choices, and filters as you type', async () => {
  const user = userEvent.setup(); render(<TriggerMenuDemo />); const input = screen.getByRole('textbox', { name: 'Team update' });
  expect(screen.queryByRole('listbox')).toBeNull(); await user.type(input, '@'); await openMatch('Team update');
  expect(await screen.findByRole('listbox')).toBeTruthy(); expect(document.querySelectorAll('[data-slot="trigger-menu-content"]')).toHaveLength(1);
  expect(screen.getByRole('option', { name: 'Alan Turing' }).getAttribute('aria-disabled')).toBe('true'); expect(screen.getByText('Engineering')).toBeTruthy(); expect(screen.queryByText('No suggestions found.')).toBeNull();
  expect(screen.getByRole('option', { name: 'Ada Lovelace' }).hasAttribute('aria-disabled')).toBe(false);
  await user.type(input, 'gra'); expect(screen.getAllByRole('option')).toHaveLength(1); expect(screen.getByRole('option', { name: 'Grace Hopper' })).toBeTruthy(); expect(document.activeElement).toBe(input);
});

test('demo arrow navigation leaves focus in textarea; Enter inserts the highlighted mention and closes', async () => {
  const user = userEvent.setup(); render(<TriggerMenuDemo />); const input = screen.getByRole('textbox', { name: 'Team update' }); await user.type(input, '@'); await openMatch('Team update');
  await user.keyboard('{ArrowDown}'); const active = input.getAttribute('aria-activedescendant'); expect(active && document.getElementById(active)).toBeTruthy(); expect(document.activeElement).toBe(input);
  await user.keyboard('{ArrowUp}{ArrowDown}{Enter}'); expect(screen.queryByRole('listbox')).toBeNull(); expect((input as HTMLTextAreaElement).value).toBe('@Grace Hopper ');
  expect(screen.getByRole('status', { name: 'Last inserted suggestion' }).textContent).toBe('Inserted: Grace Hopper');
});

test('demo slash templates use custom insertion, Tab chooses, and pointer choices update the same callback', async () => {
  const user = userEvent.setup(); render(<TriggerMenuDemo />); const input = screen.getByRole('textbox', { name: 'Team update' });
  await user.type(input, '/summary'); await openMatch('Team update'); await user.keyboard('{Tab}'); expect((input as HTMLTextAreaElement).value).toBe('Here is a summary of our progress: '); expect(screen.queryByRole('listbox')).toBeNull();
  await user.clear(input); await user.type(input, '/'); await openMatch('Team update'); await user.click(screen.getByRole('option', { name: 'Plan next steps' })); expect((input as HTMLTextAreaElement).value).toBe('Next steps for the team: '); expect(document.activeElement).toBe(input);
  expect(screen.getByRole('status', { name: 'Last inserted suggestion' }).textContent).toBe('Inserted: Plan next steps');
});

test('Escape dismisses the match, typing stays dismissed, Ctrl+Space reopens, and no matches shows empty text', async () => {
  const user = userEvent.setup(); render(<TriggerMenuDemo />); const input = screen.getByRole('textbox', { name: 'Team update' }); await user.type(input, '@'); await openMatch('Team update'); await user.keyboard('{Escape}'); expect(screen.queryByRole('listbox')).toBeNull(); expect(document.activeElement).toBe(input);
  await user.type(input, 'a'); expect(screen.queryByRole('listbox')).toBeNull(); await user.keyboard('{Control>} {/Control}'); expect(await screen.findByRole('listbox')).toBeTruthy();
  await user.clear(input); await user.type(input, '@'); await openMatch('Team update'); await user.type(input, 'nobody'); expect(await screen.findByText('No suggestions found.')).toBeTruthy(); expect(screen.queryAllByRole('option')).toHaveLength(0);
});

test('Token Input demo suggestions insert atomic mention chips instead of textarea text', async () => {
  const user = userEvent.setup(); render(<TokenInputDemo />); const input = screen.getByRole('textbox', { name: 'Message with references' });
  input.tabIndex = 0; await user.click(input);
  const selection = window.getSelection()!; const range = document.createRange(); range.selectNodeContents(input); range.collapse(false); selection.removeAllRanges(); selection.addRange(range);
  await user.keyboard(' @gra'); await openMatch('Message suggestions');
  await user.click(await screen.findByRole('option', { name: 'Grace Hopper' })); expect(input.querySelectorAll('[data-slot="token-input-token"]')).toHaveLength(3); expect(input.querySelector('[data-token-type="mention"]')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Preview message' })); expect(screen.getByRole('status', { name: 'Message preview' }).textContent).toContain('Grace Hopper');
});

test('default styled data popup works without explicit Content and onSelect can cancel insertion', async () => {
  const user = userEvent.setup(); const select = vi.fn((_: string, details: TriggerMenu.TriggerMenuSelectDetails) => details.preventDefault());
  render(<TriggerMenu.Root triggers={[{ char: '@', items: people }]} onSelect={select}><TriggerMenu.Input aria-label="Cancellable message" /><TriggerMenu.Status /></TriggerMenu.Root>);
  const input = screen.getByRole('textbox', { name: 'Cancellable message' }); await user.type(input, '@ada'); await openMatch('Cancellable message'); expect(document.querySelector('[data-slot="trigger-menu-content"]')?.classList.contains('rounded-2xl')).toBe(true); await user.keyboard('{Enter}'); expect(select).toHaveBeenCalledWith('ada', expect.objectContaining({ trigger: '@' })); expect((input as HTMLTextAreaElement).value).toBe('@ada');
});

test('controller opens a trigger, reads query, inserts, closes and focuses a custom single-line input', async () => {
  const controller = TriggerMenu.createTriggerMenuController(); const ref = createRef<HTMLTextAreaElement>();
  render(<TriggerMenu.Root controller={controller} triggers={[{ char: '@', items: people }]}><TriggerMenu.Input ref={ref} aria-label="Single line" render={<input />} className={() => 'custom-input'} style={() => ({ color: 'red' })} /><TriggerMenu.Status /></TriggerMenu.Root>);
  const input = screen.getByRole('combobox', { name: 'Single line' }); expect(input.tagName).toBe('INPUT'); expect(ref.current).toBe(input); expect(input.classList.contains('custom-input')).toBe(true);
  await act(async () => { void controller.open({ trigger: '@' }); }); await waitFor(() => expect(controller.isOpen()).toBe(true)); expect(controller.getMatch()?.trigger).toBe('@'); expect(controller.getQuery()).toBe('');
  await act(async () => { controller.insert('Custom insertion'); }); expect((input as HTMLInputElement).value).toBe('Custom insertion');
  await act(async () => { controller.close(); controller.focus(); }); expect(controller.isOpen()).toBe(false); expect(document.activeElement).toBe(input);
});

test('composed popup parts keep custom children, refs, functional classes, icons and group semantics', async () => {
  const user = userEvent.setup(); const ref = createRef<HTMLDivElement>();
  render(<TriggerMenu.Root triggers={[{ char: '@' }]}><TriggerMenu.Input aria-label="Composed message" /><TriggerMenu.Content ref={ref} className={() => 'custom-popup'} style={() => ({ color: 'red' })}><TriggerMenu.List><TriggerMenu.Group><TriggerMenu.GroupLabel>People</TriggerMenu.GroupLabel><TriggerMenu.Item value="ada" label="Ada"><TriggerMenu.ItemIcon><span>@</span></TriggerMenu.ItemIcon>{'Ada'}</TriggerMenu.Item><TriggerMenu.Separator /><TriggerMenu.Item value="grace" label="Grace" disabled>Grace</TriggerMenu.Item></TriggerMenu.Group></TriggerMenu.List><TriggerMenu.Empty>{(state) => state.loading ? 'Waiting' : 'Empty'}</TriggerMenu.Empty></TriggerMenu.Content><TriggerMenu.Status /><TriggerMenu.Hint /></TriggerMenu.Root>);
  await user.type(screen.getByRole('textbox', { name: 'Composed message' }), '@'); await openMatch('Composed message'); expect(ref.current?.classList.contains('custom-popup')).toBe(true); expect(ref.current?.style.color).toBe('red'); expect(screen.getByRole('group', { name: 'People' })).toBeTruthy(); expect(screen.getByRole('option', { name: 'Ada' }).hasAttribute('data-has-icon')).toBe(true); expect(screen.getByRole('option', { name: 'Grace' }).getAttribute('aria-disabled')).toBe('true');
  expect(document.querySelectorAll('[data-slot="trigger-menu-content"]')).toHaveLength(1);
});

test('server markup keeps the named field and status without an open popup', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<TriggerMenuDemo />); expect(host.querySelector('textarea')?.getAttribute('aria-label')).toBe('Team update'); expect(host.textContent).toContain('Team update'); expect(host.querySelector('[data-slot="trigger-menu-status"]')).toBeTruthy(); expect(host.querySelector('[role="listbox"]')).toBeNull();
});

test('async data shows loading then results, and cancelling an open change keeps the popup closed', async () => {
  const user = userEvent.setup(); const controller = TriggerMenu.createTriggerMenuController();
  let resolve!: (items: TriggerMenu.TriggerMenuData) => void;
  const load = vi.fn(() => new Promise<TriggerMenu.TriggerMenuData>((done) => { resolve = done; }));
  const view = render(<TriggerMenu.Root controller={controller} triggers={[{ char: '@', items: load }]}><TriggerMenu.Input aria-label="Loading suggestions" /><TriggerMenu.Status /></TriggerMenu.Root>);
  await user.click(screen.getByRole('textbox', { name: 'Loading suggestions' }));
  await act(async () => { void controller.open(); });
  expect(await screen.findByText('Loading suggestions…')).toBeTruthy(); await waitFor(() => expect(load).toHaveBeenCalled());
  await act(async () => { resolve(people); }); expect(await screen.findByRole('option', { name: 'Ada Lovelace' })).toBeTruthy(); expect(screen.queryByText('Loading suggestions…')).toBeNull();
  view.unmount();
  render(<TriggerMenu.Root controller={controller} triggers={[{ char: '@', items: people }]} onOpenChange={(_, details) => details.cancel()}><TriggerMenu.Input aria-label="Locked suggestions" /><TriggerMenu.Status /></TriggerMenu.Root>);
  await user.click(screen.getByRole('textbox', { name: 'Locked suggestions' })); await act(async () => { void controller.open(); }); expect(controller.isOpen()).toBe(false); expect(screen.queryByRole('listbox')).toBeNull();
});

test('agents find the named editor, open suggestions, and insert through the controller actions', async () => {
  const user = userEvent.setup(); render(<TriggerMenuDemo />); await user.click(screen.getByRole('textbox', { name: 'Team update' })); const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy(); expect(entries.map((entry) => entry.label)).toContain('Team update');
  const result = await agent.act({ steps: [{ ref: 'Team update', action: 'insert', args: ['A team update'] }] }); expect(result.ok, result.error?.message).toBe(true); expect((screen.getByRole('textbox', { name: 'Team update' }) as HTMLTextAreaElement).value).toBe('A team update');
});
