import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { afterEach, expect, test, vi } from 'vitest';

import ToastDemo from '@/components/demos/v2/toast-demo';
import * as Toast from '@/components/ui/v2/toast';

const agent = createAgent();
const queues: Toast.Toaster<React.ReactNode>[] = [];
const queue = () => { const toaster = Toast.createToaster({ duration: Infinity }); queues.push(toaster); return toaster; };
const cards = () => [...document.querySelectorAll<HTMLElement>('[data-slot="toast"]')];
afterEach(() => { act(() => { queues.forEach((toaster) => toaster.dismiss()); }); queues.length = 0; vi.useRealTimers(); });

test('demo shows named status notifications with descriptions, types, close buttons, and no focus stealing', async () => {
  const user = userEvent.setup(); render(<ToastDemo />);
  for (const [label, title, type] of [
    ['Show success', 'Changes saved', 'success'], ['Show info', 'Update available', 'info'],
    ['Show warning', 'Storage almost full', 'warning'], ['Show error', 'Could not save changes', 'error'],
  ]) {
    const button = screen.getByRole('button', { name: label });
    await user.click(button);
    const region = await screen.findByRole('region', { name: 'Workspace notifications' });
    const titleNode = within(region).getByText(title, { selector: '[data-slot="toast-title"]' });
    const card = titleNode.closest<HTMLElement>('[data-slot="toast"]')!;
    expect(card.getAttribute('data-type')).toBe(type);
    expect(card.getAttribute('aria-labelledby')?.split(' ')).toContain(titleNode.id);
    const description = card.querySelector('[data-slot="toast-description"]')!;
    expect(card.getAttribute('aria-describedby')?.split(' ')).toContain(description.id);
    expect(description.textContent).toBeTruthy();
    expect(document.activeElement).toBe(button);
    expect(card.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    await user.click(within(card).getByRole('button', { name: 'Dismiss notification' }));
    await waitFor(() => expect(card.isConnected).toBe(false));
  }
});

test('archive callback changes application state and Undo restores it and dismisses its persistent toast', async () => {
  const user = userEvent.setup(); render(<ToastDemo />);
  const button = screen.getByRole('button', { name: 'Archive project' });
  await user.click(button);
  expect(screen.getByRole('status', { name: 'Project status' }).textContent).toBe('Project archived.');
  expect(button.hasAttribute('disabled')).toBe(true);
  const undo = await screen.findByRole('button', { name: 'Undo' });
  await user.click(undo);
  expect(screen.getByRole('status', { name: 'Project status' }).textContent).toBe('Project active.');
  expect(button.hasAttribute('disabled')).toBe(false);
  await waitFor(() => expect(cards()).toHaveLength(0));
  await user.click(button);
  await user.click(await screen.findByRole('button', { name: 'Dismiss notification' }));
  expect(screen.getByRole('status', { name: 'Project status' }).textContent).toBe('Project archived.');
});

test('F6 reaches a toast, Tab reaches its action, Escape dismisses it and restores trigger focus', async () => {
  const user = userEvent.setup(); render(<ToastDemo />);
  const button = screen.getByRole('button', { name: 'Archive project' });
  // Use another enabled trigger as the focus return target after archiving.
  await user.click(button);
  const origin = screen.getByRole('button', { name: 'Show success' }); origin.focus();
  await user.keyboard('{F6}');
  await waitFor(() => expect(document.activeElement).toBe(cards()[0]));
  expect(screen.getByRole('region', { name: 'Workspace notifications' }).getAttribute('aria-keyshortcuts')).toBe('F6');
  await user.tab(); expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Undo' }));
  await user.keyboard('{Escape}');
  await waitFor(() => expect(cards()).toHaveLength(0)); expect(document.activeElement).toBe(origin);
});

test('region forwards position, visibility limit, expansion, and renders isolated queues newest first', async () => {
  const first = queue(); const second = queue();
  render(<div dir="rtl"><Toast.Region toaster={first} side="top" align="start" expanded maxVisible={2} aria-label="First notifications" /><Toast.Region toaster={second} aria-label="Second notifications" /></div>);
  await act(async () => { first('One'); first('Two'); first('Three'); second('Separate'); });
  const region = screen.getByRole('region', { name: 'First notifications' });
  expect(region.getAttribute('data-side')).toBe('top'); expect(region.getAttribute('data-align')).toBe('start'); expect(region.hasAttribute('data-expanded')).toBe(true);
  expect(within(region).queryByText('One')).toBeNull();
  expect([...region.querySelectorAll('[data-slot="toast-title"]')].map((node) => node.textContent)).toEqual(['Three', 'Two']);
  expect(within(screen.getByRole('region', { name: 'Second notifications' })).getByText('Separate')).toBeTruthy();
  await userEvent.setup().click(within(region).getAllByRole('button', { name: 'Dismiss notification' })[0]);
  await waitFor(() => expect(within(region).getByText('One')).toBeTruthy());
});

test('cancel callback, non-dismissible messages, and cancellation of onDismiss are preserved', async () => {
  const toaster = queue(); const cancel = vi.fn(); const dismissed = vi.fn((details: Toast.ToastDismissDetails) => details.cancel());
  render(<Toast.Region toaster={toaster} />);
  await act(async () => { toaster('Protected', { dismissible: false, cancel: { label: 'Got it', onCancel: cancel } }); });
  expect(screen.queryByRole('button', { name: 'Dismiss notification' })).toBeNull();
  await userEvent.setup().click(screen.getByRole('button', { name: 'Got it' })); expect(cancel).toHaveBeenCalledOnce();
  await waitFor(() => expect(cards()).toHaveLength(0));
  await act(async () => { toaster('Keep this', { onDismiss: dismissed }); });
  await userEvent.setup().click(screen.getByRole('button', { name: 'Dismiss notification' }));
  expect(dismissed.mock.calls[0][0].reason).toBe('close-press'); expect(cards()).toHaveLength(1);
});

test('action links retain native navigation and dismiss false keeps a toast available', async () => {
  const toaster = queue(); const action = vi.fn(); render(<Toast.Region toaster={toaster} />);
  await act(async () => { toaster('Ready', { action: { label: 'Read documentation', href: '/docs/v2/introduction', dismiss: false, onAction: action } }); });
  const link = screen.getByRole('link', { name: 'Read documentation' });
  expect(link.getAttribute('href')).toBe('/docs/v2/introduction');
  // Prevent jsdom navigation after the SDK handler has processed the native click.
  document.addEventListener('click', (event) => event.preventDefault(), { once: true });
  await userEvent.setup().click(link); expect(action).toHaveBeenCalledOnce(); expect(cards()).toHaveLength(1);
});

test('async custom actions expose pending state, ignore repeated presses, and dismiss after completion', async () => {
  const toaster = queue(); let finish!: () => void; const task = new Promise<void>((resolve) => { finish = resolve; }); const action = vi.fn(() => task);
  render(<Toast.Region toaster={toaster}>{() => <Toast.Root><Toast.Title /><Toast.Action>{(state) => state.pending ? 'Restoring…' : 'Restore'}</Toast.Action><Toast.Close /></Toast.Root>}</Toast.Region>);
  await act(async () => { toaster('Deleted', { action: { label: 'Restore', onAction: action } }); });
  const user = userEvent.setup(); await user.click(screen.getByRole('button', { name: 'Restore' }));
  const pending = screen.getByRole('button', { name: 'Restoring…' }); expect(pending.hasAttribute('data-pending')).toBe(true);
  await user.click(pending); expect(action).toHaveBeenCalledOnce();
  await act(async () => { finish(); }); await waitFor(() => expect(cards()).toHaveLength(0));
});

test('imperative updates reuse a toast and promise completion updates loading to success', async () => {
  const toaster = queue(); render(<Toast.Region toaster={toaster} />);
  await act(async () => { toaster.loading('Preparing', { id: 'job' }); });
  expect(cards()[0].getAttribute('data-type')).toBe('loading');
  await act(async () => { expect(toaster.update('job', { title: 'Prepared', type: 'success' })).toBe(true); });
  expect(cards()).toHaveLength(1); expect(cards()[0].textContent).toContain('Prepared');
  let finish!: (value: string) => void; const promise = new Promise<string>((resolve) => { finish = resolve; });
  await act(async () => { toaster.promise(promise, { loading: 'Working', success: (result) => 'Finished ' + result, error: 'Failed' }); });
  await act(async () => { finish('report'); });
  await waitFor(() => expect(screen.getByText('Finished report', { selector: '[data-slot="toast-title"]' })).toBeTruthy());
  await act(async () => { toaster.dismiss(); }); await waitFor(() => expect(cards()).toHaveLength(0));
});

test('timed notifications pause on hover and close after their remaining duration', async () => {
  vi.useFakeTimers(); const toaster = queue(); render(<Toast.Region toaster={toaster} />);
  await act(async () => { toaster('Temporary', { duration: 1000 }); });
  await act(async () => { vi.advanceTimersByTime(400); });
  const region = screen.getByRole('region', { name: 'Notifications' }); fireEvent.pointerEnter(region, { pointerType: 'mouse' });
  await act(async () => { vi.advanceTimersByTime(2000); }); expect(cards()).toHaveLength(1);
  fireEvent.pointerLeave(region, { pointerType: 'mouse' });
  await act(async () => { vi.advanceTimersByTime(1100); }); expect(cards()).toHaveLength(0);
});

test('all styled parts preserve refs, custom rendering, children, and state class callbacks', async () => {
  const toaster = queue(); const region = createRef<HTMLElement>(); const root = createRef<HTMLLIElement>(); const title = createRef<HTMLDivElement>(); const description = createRef<HTMLDivElement>(); const action = createRef<HTMLButtonElement>(); const close = createRef<HTMLButtonElement>();
  render(<Toast.Region ref={region} toaster={toaster} className={() => 'custom-region'}>{() => <Toast.Root ref={root} className={(state) => 'custom-' + state.type}><Toast.Title ref={title} render={<h3 />} className={() => 'custom-title'} /><Toast.Description ref={description} className={() => 'custom-description'} /><Toast.Action ref={action} className={() => 'custom-action'} /><Toast.Close ref={close} className={() => 'custom-close'}>Dismiss</Toast.Close></Toast.Root>}</Toast.Region>);
  await act(async () => { toaster.success('Custom title', { description: 'Custom description', action: { label: 'Confirm', dismiss: false } }); });
  for (const [ref, name] of [[region, 'region'], [root, 'success'], [title, 'title'], [description, 'description'], [action, 'action'], [close, 'close']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(title.current?.tagName).toBe('H3'); expect(close.current?.textContent).toBe('Dismiss'); expect(close.current?.hasAttribute('aria-label')).toBe(false);
});

test('server rendering starts with named demo controls and no notification cards', () => {
  const html = renderToStaticMarkup(<ToastDemo />); const host = document.createElement('div'); host.innerHTML = html;
  expect([...host.querySelectorAll('button')].map((node) => node.textContent)).toEqual(['Show success', 'Show info', 'Show warning', 'Show error', 'Archive project']);
  expect(host.querySelector('[data-slot="toast"]')).toBeNull(); expect(host.textContent).toContain('Press F6');
});

test('agents can find named controls, archive the project, and invoke Undo through the SDK', async () => {
  render(<ToastDemo />);
  const result = await agent.act({ steps: [{ ref: 'Archive project', action: 'press' }] }); expect(result.ok, result.error?.message).toBe(true);
  await screen.findByRole('button', { name: 'Undo' });
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  expect(entries.map((entry) => entry.label)).toEqual(expect.arrayContaining(['Show success', 'Show info', 'Show warning', 'Show error', 'Archive project']));
  const notification = entries.find((entry) => entry.component === 'toast');
  expect(notification?.label).toBe('Project archived');
  expect(notification?.buttons).toEqual(['Undo', 'Dismiss notification']);
  const undone = await agent.act({ steps: [{ ref: 'Undo', action: 'press' }] }); expect(undone.ok, undone.error?.message).toBe(true);
  expect(screen.getByRole('status', { name: 'Project status' }).textContent).toBe('Project active.');
});
