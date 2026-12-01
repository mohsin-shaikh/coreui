import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import AlertDialogDemo from '@/components/demos/v2/alert-dialog-demo';
import * as AlertDialog from '@/components/ui/v2/alert-dialog';

let approve = false;
const agent = createAgent({ allow: (step) => !step.confirm || approve });
const button = (name: string) => screen.getByRole<HTMLButtonElement>('button', { name });
const draftInput = () => screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Draft' });
const question = 'Discard unsaved changes?';

async function openDemo(user: ReturnType<typeof userEvent.setup>) {
  await user.click(button('Discard draft'));
  return screen.findByRole('alertdialog', { name: question });
}

test('demo opens a named and described modal with Cancel focused before the destructive choice', async () => {
  const user = userEvent.setup();
  render(<AlertDialogDemo />);
  expect(screen.queryByRole('alertdialog')).toBeNull();
  expect(button('Discard draft').hasAttribute('aria-disabled')).toBe(false);
  await user.tab();
  expect(document.activeElement).toBe(draftInput());
  await user.tab();
  expect(document.activeElement).toBe(button('Discard draft'));
  await user.keyboard('{Enter}');
  const dialog = await screen.findByRole('alertdialog', { name: question });
  expect(dialog.getAttribute('aria-modal')).toBe('true');
  expect(dialog.getAttribute('aria-labelledby')).toBe(within(dialog).getByRole('heading', { name: question }).id);
  expect(dialog.getAttribute('aria-describedby')).toBe(within(dialog).getByText('Your draft text will be cleared. Choose Cancel to keep editing.').id);
  await waitFor(() => expect(document.activeElement).toBe(button('Cancel')));
  expect(button('Cancel').type).toBe('button');
  const confirm = button('Discard changes');
  expect(confirm.classList.contains('bg-error-base')).toBe(true);
  expect(confirm.hasAttribute('variant')).toBe(false);
  expect(confirm.getAttribute('data-agent-confirm')).toBe('Clears the draft text.');
});

test('Tab stays inside, outside presses keep the dialog open, and Escape restores trigger focus', async () => {
  const user = userEvent.setup();
  render(<AlertDialogDemo />);
  const dialog = await openDemo(user);
  await waitFor(() => expect(document.activeElement).toBe(button('Cancel')));
  await user.tab();
  expect(document.activeElement).toBe(button('Discard changes'));
  await user.tab();
  expect(document.activeElement).toBe(button('Cancel'));
  await user.tab({ shift: true });
  expect(document.activeElement).toBe(button('Discard changes'));
  const backdrop = document.querySelector<HTMLElement>('[data-slot="alert-dialog-backdrop"]')!;
  await user.click(backdrop);
  expect(screen.getByRole('alertdialog', { name: question })).toBe(dialog);
  await user.keyboard('{Escape}');
  await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  expect(document.activeElement).toBe(button('Discard draft'));
  expect(draftInput().value).toBe('Draft ideas for the next release.');
  expect(screen.getByRole('status', { name: 'Draft result' }).textContent).toBe('Draft kept.');
});

test('Cancel preserves edited text, confirmation discards it, and Restore example makes the demo reusable', async () => {
  const user = userEvent.setup();
  render(<AlertDialogDemo />);
  await user.clear(draftInput());
  await user.type(draftInput(), 'Keep this draft');
  await openDemo(user);
  await waitFor(() => expect(document.activeElement).toBe(button('Cancel')));
  await user.keyboard('{Enter}');
  await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  expect(draftInput().value).toBe('Keep this draft');
  expect(document.activeElement).toBe(button('Discard draft'));
  await openDemo(user);
  await user.click(button('Discard changes'));
  await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  expect(draftInput().value).toBe('');
  expect(screen.getByRole('status', { name: 'Draft result' }).textContent).toBe('Draft discarded.');
  expect(document.activeElement).toBe(button('Discard draft'));
  await user.click(button('Restore example'));
  expect(draftInput().value).toBe('Draft ideas for the next release.');
  expect(screen.getByRole('status', { name: 'Draft result' }).textContent).toBe('');
});

test('disabled triggers reject presses, including a trigger kept focusable for discovery', async () => {
  const user = userEvent.setup();
  render(
    <AlertDialog.Root>
      <AlertDialog.Trigger disabled>Disabled trigger</AlertDialog.Trigger>
      <AlertDialog.Trigger disabled focusableWhenDisabled>Focusable trigger</AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Title>Unavailable question</AlertDialog.Title>
        <AlertDialog.Description>Unavailable action.</AlertDialog.Description>
        <AlertDialog.Close>Cancel</AlertDialog.Close>
      </AlertDialog.Content>
    </AlertDialog.Root>,
  );
  expect(button('Disabled trigger').disabled).toBe(true);
  await user.click(button('Disabled trigger'));
  expect(screen.queryByRole('alertdialog')).toBeNull();
  await user.tab();
  expect(document.activeElement).toBe(button('Focusable trigger'));
  expect(button('Focusable trigger').getAttribute('aria-disabled')).toBe('true');
  await user.keyboard(' {Enter}');
  await user.click(button('Focusable trigger'));
  expect(screen.queryByRole('alertdialog')).toBeNull();
});

test('async Close actions keep focus and block dismissal, show errors, and close after a successful retry', async () => {
  const user = userEvent.setup();
  let resolve!: () => void;
  let reject!: (error: Error) => void;
  const action = vi.fn(() => new Promise<void>((yes, no) => { resolve = yes; reject = no; }));
  const dismissed = vi.fn();
  const changed = vi.fn();
  render(
    <AlertDialog.Root onOpenChange={changed} onDismissAttempt={dismissed} pendingAnnouncement="Applying changes">
      <AlertDialog.Trigger>Review action</AlertDialog.Trigger>
      <AlertDialog.Backdrop />
      <AlertDialog.Content>
        <AlertDialog.Title>Apply changes?</AlertDialog.Title>
        <AlertDialog.Description>Review before applying.</AlertDialog.Description>
        <AlertDialog.Close>Cancel</AlertDialog.Close>
        <AlertDialog.Close value="confirm" action={action} variant="error" mode="filled" render={(props, state) => (
          <div>
            <p role="alert">{state.error instanceof Error ? state.error.message : ''}</p>
            <button {...props} aria-label="Confirm action">{state.pending ? 'Applying…' : state.error ? 'Try again' : 'Apply'}</button>
          </div>
        )} />
      </AlertDialog.Content>
    </AlertDialog.Root>,
  );
  await user.click(button('Review action'));
  await user.click(button('Confirm action'));
  expect(action).toHaveBeenCalledTimes(1);
  expect(button('Confirm action').getAttribute('aria-busy')).toBe('true');
  expect(button('Confirm action').getAttribute('aria-disabled')).toBe('true');
  expect(button('Confirm action').hasAttribute('data-pending')).toBe(true);
  expect(button('Confirm action').disabled).toBe(false);
  expect(document.activeElement).toBe(button('Confirm action'));
  expect(button('Cancel').getAttribute('aria-disabled')).toBe('true');
  await user.click(button('Cancel'));
  await user.keyboard('{Escape}');
  expect(screen.getByRole('alertdialog', { name: 'Apply changes?' })).toBeTruthy();
  expect(dismissed).toHaveBeenCalled();
  await act(async () => { reject(new Error('Please try again.')); });
  expect(screen.getByRole('alert').textContent).toBe('Please try again.');
  expect(button('Confirm action').textContent).toBe('Try again');
  expect(button('Confirm action').hasAttribute('data-pending')).toBe(false);
  await user.click(button('Confirm action'));
  expect(action).toHaveBeenCalledTimes(2);
  await act(async () => { resolve(); });
  await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  expect(changed).toHaveBeenLastCalledWith(false, expect.objectContaining({ reason: 'action', returnValue: 'confirm' }));
  expect(document.activeElement).toBe(button('Review action'));
});

test('controlled open state can refuse a close until the owner permits it', async () => {
  const user = userEvent.setup();
  let allowClose = false;
  function Controlled() {
    const [open, setOpen] = useState(false);
    return (
      <AlertDialog.Root open={open} onOpenChange={(next, details) => { if (!next && !allowClose) details.cancel(); else setOpen(next); }}>
        <AlertDialog.Trigger>Review controlled</AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Title>Controlled question</AlertDialog.Title>
          <AlertDialog.Description>Choose an answer.</AlertDialog.Description>
          <AlertDialog.Close>Cancel</AlertDialog.Close>
        </AlertDialog.Content>
      </AlertDialog.Root>
    );
  }
  render(<Controlled />);
  await user.click(button('Review controlled'));
  await user.click(button('Cancel'));
  expect(screen.getByRole('alertdialog', { name: 'Controlled question' })).toBeTruthy();
  allowClose = true;
  await user.click(button('Cancel'));
  await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  expect(document.activeElement).toBe(button('Review controlled'));
});

test('controller payloads reach typed content and the open promise returns the chosen answer', async () => {
  const user = userEvent.setup();
  const controller = AlertDialog.createAlertDialogController<{ name: string }, 'confirm' | 'cancel'>();
  render(
    <AlertDialog.Root controller={controller}>
      <AlertDialog.Content<{ name: string }>>
        {(state) => <>
          <AlertDialog.Title>Archive item?</AlertDialog.Title>
          <AlertDialog.Description>{state.payload?.name}</AlertDialog.Description>
          <AlertDialog.Close value="cancel">Cancel</AlertDialog.Close>
          <AlertDialog.Close value="confirm">Archive</AlertDialog.Close>
        </>}
      </AlertDialog.Content>
    </AlertDialog.Root>,
  );
  let result!: ReturnType<typeof controller.open>;
  act(() => { result = controller.open({ payload: { name: 'Quarterly report' } }); });
  const dialog = await screen.findByRole('alertdialog', { name: 'Archive item?' });
  expect(within(dialog).getByText('Quarterly report')).toBeTruthy();
  await user.click(button('Archive'));
  expect(await result).toMatchObject({ returnValue: 'confirm', reason: 'close-press' });
  expect(controller.isOpen()).toBe(false);
});

test('custom parts preserve refs, render elements, state classes, and explicit focus targets', async () => {
  const user = userEvent.setup();
  const trigger = createRef<HTMLButtonElement>();
  const backdrop = createRef<HTMLDivElement>();
  const content = createRef<HTMLElement>();
  const title = createRef<HTMLHeadingElement>();
  const description = createRef<HTMLSpanElement>();
  const cancel = createRef<HTMLButtonElement>();
  const returnTarget = createRef<HTMLButtonElement>();
  render(
    <AlertDialog.Root>
      <button type="button" ref={returnTarget}>After review</button>
      <AlertDialog.Trigger ref={trigger} className={(state) => state.open ? 'open-trigger' : 'closed-trigger'}>Custom review</AlertDialog.Trigger>
      <AlertDialog.Backdrop ref={backdrop} className={(state) => state.open ? 'open-backdrop' : ''} />
      <AlertDialog.Content keepMounted render={<section ref={content} />} initialFocus={() => cancel.current} finalFocus={() => returnTarget.current} className={(state) => state.open ? 'open-content' : 'closed-content'}>
        <AlertDialog.Title render={<h3 ref={title} />} className={() => 'custom-title'}>Custom question</AlertDialog.Title>
        <AlertDialog.Description render={<span ref={description} />} className={() => 'custom-description'}>Custom explanation.</AlertDialog.Description>
        <AlertDialog.Close>Back</AlertDialog.Close>
        <AlertDialog.Close ref={cancel} className={() => 'custom-close'}>Cancel</AlertDialog.Close>
      </AlertDialog.Content>
    </AlertDialog.Root>,
  );
  expect(trigger.current?.classList.contains('closed-trigger')).toBe(true);
  await user.click(button('Custom review'));
  await waitFor(() => expect(document.activeElement).toBe(cancel.current));
  expect(trigger.current?.classList.contains('open-trigger')).toBe(true);
  expect(backdrop.current?.classList.contains('open-backdrop')).toBe(true);
  expect(content.current?.tagName).toBe('SECTION');
  expect(content.current?.classList.contains('open-content')).toBe(true);
  expect(title.current?.tagName).toBe('H3');
  expect(title.current?.classList.contains('custom-title')).toBe(true);
  expect(description.current?.classList.contains('custom-description')).toBe(true);
  expect(cancel.current?.classList.contains('custom-close')).toBe(true);
  await user.click(button('Cancel'));
  await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  expect(content.current?.classList.contains('closed-content')).toBe(true);
  expect(document.activeElement).toBe(returnTarget.current);
});

test('server markup keeps the draft and trigger available and defers the closed modal', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(<AlertDialogDemo />);
  expect(within(host).getByRole('button', { name: 'Discard draft' })).toBeTruthy();
  const draft = host.querySelector('textarea')!;
  expect(draft.value).toBe('Draft ideas for the next release.');
  expect(draft.getAttribute('aria-labelledby')).toBe(host.querySelector('label')?.id);
  expect(host.querySelector('[role="alertdialog"]')).toBeNull();
  expect(within(host).getByRole('button', { name: 'Restore example' })).toBeTruthy();
});

test('agents can edit the draft and cancel freely while confirmation requires approval', async () => {
  approve = false;
  render(<AlertDialogDemo />);
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = components.map((entry) => entry.label);
  for (const label of ['Draft', 'Discard draft', 'Restore example']) expect(labels).toContain(label);
  expect(await agent.act({ steps: [
    { ref: 'Draft', action: 'setValue', args: ['Agent draft'] },
    { ref: 'Discard draft', action: 'setOpen', args: [true] },
    { ref: question, action: 'press', args: ['Cancel'] },
  ] })).toMatchObject({ ok: true });
  expect(draftInput().value).toBe('Agent draft');
  expect(screen.getByRole('status', { name: 'Draft result' }).textContent).toBe('Draft kept.');
  const discard = { steps: [{ ref: 'Discard draft', action: 'press', args: ['Discard changes'] }] };
  expect((await agent.act(discard)).ok).toBe(false);
  expect(screen.queryByRole('alertdialog')).toBeNull();
  expect(draftInput().value).toBe('Agent draft');
  approve = true;
  expect(await agent.act(discard)).toMatchObject({ ok: true });
  expect(draftInput().value).toBe('');
  expect(screen.getByRole('status', { name: 'Draft result' }).textContent).toBe('Draft discarded.');
  expect(await agent.act({ steps: [{ ref: 'Restore example', action: 'press' }] })).toMatchObject({ ok: true });
  expect(draftInput().value).toBe('Draft ideas for the next release.');
  approve = false;
});
