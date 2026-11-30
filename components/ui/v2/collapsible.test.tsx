import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import CollapsibleDemo from '@/components/demos/v2/collapsible-demo';
import * as Button from '@/components/ui/v2/button';
import * as Collapsible from '@/components/ui/v2/collapsible';

const agent = createAgent();

function trigger(name = 'Project details') {
  return screen.getByRole('button', { name });
}

test('the demo opens and unmounts its default panel with a linked trigger', async () => {
  const user = userEvent.setup();
  render(<CollapsibleDemo />);
  expect(trigger().getAttribute('aria-expanded')).toBe('false');
  expect(screen.queryByText('Sophia Chen')).toBeNull();

  await user.click(trigger());
  expect(trigger().getAttribute('aria-expanded')).toBe('true');
  const panel = document.getElementById(trigger().getAttribute('aria-controls')!)!;
  expect(panel.textContent).toContain('Sophia Chen');
  expect(panel.getAttribute('data-slot')).toBe('collapsible-panel');

  await user.click(trigger());
  await waitFor(() => expect(screen.queryByText('Sophia Chen')).toBeNull());
  expect(trigger().getAttribute('aria-expanded')).toBe('false');
});

test('Enter and Space toggle the panel while focus stays on its trigger', async () => {
  const user = userEvent.setup();
  render(<CollapsibleDemo />);
  await user.tab();
  expect(document.activeElement).toBe(trigger());
  await user.keyboard('{Enter}');
  expect(trigger().getAttribute('aria-expanded')).toBe('true');
  expect(document.activeElement).toBe(trigger());
  await user.keyboard(' ');
  expect(trigger().getAttribute('aria-expanded')).toBe('false');
  expect(document.activeElement).toBe(trigger());
});

test('kept-mounted notes survive closing and closed fields leave the tab order', async () => {
  const user = userEvent.setup();
  render(<CollapsibleDemo />);
  const noteTrigger = trigger('Add a delivery note');
  expect(screen.queryByRole('textbox', { name: 'Delivery note' })).toBeNull();
  await user.click(noteTrigger);
  await user.tab();
  const note = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Delivery note' });
  expect(document.activeElement).toBe(note);
  await user.keyboard('Leave it at reception.');

  await user.click(noteTrigger);
  await waitFor(() => expect(screen.queryByRole('textbox', { name: 'Delivery note' })).toBeNull());
  expect(note.isConnected).toBe(true);
  await user.tab();
  expect(document.activeElement).toBe(trigger('Advanced settings'));

  await user.click(noteTrigger);
  expect(screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Delivery note' }).value).toBe('Leave it at reception.');
});

test('the disabled demo trigger remains focusable and rejects mouse and keyboard presses', async () => {
  const user = userEvent.setup();
  render(<CollapsibleDemo />);
  const disabled = trigger('Advanced settings');
  expect(disabled.getAttribute('aria-disabled')).toBe('true');
  expect(disabled.hasAttribute('disabled')).toBe(false);
  await user.click(disabled);
  expect(document.activeElement).toBe(disabled);
  await user.keyboard('{Enter} ');
  expect(disabled.getAttribute('aria-expanded')).toBe('false');
  expect(screen.queryByText('Not available for this workspace.')).toBeNull();
});

test('controlled state updates from the trigger and returns focus when content closes itself', async () => {
  function Controlled() {
    const [open, setOpen] = useState(false);
    return (
      <Collapsible.Root aria-label="Settings" open={open} onOpenChange={setOpen}>
        <Collapsible.Trigger>Settings</Collapsible.Trigger>
        <Collapsible.Panel className={({ open }) => open ? 'opacity-100' : 'opacity-0'}>
          <Button.Root onClick={() => setOpen(false)}>Close settings</Button.Root>
        </Collapsible.Panel>
      </Collapsible.Root>
    );
  }
  const user = userEvent.setup();
  render(<Controlled />);
  await user.click(trigger('Settings'));
  expect(trigger('Settings').getAttribute('aria-expanded')).toBe('true');
  const panel = document.getElementById(trigger('Settings').getAttribute('aria-controls')!)!;
  expect(panel.classList.contains('opacity-100')).toBe(true);
  await user.tab();
  expect(document.activeElement).toBe(trigger('Close settings'));
  await user.keyboard('{Enter}');
  await waitFor(() => expect(document.activeElement).toBe(trigger('Settings')));
  expect(trigger('Settings').getAttribute('aria-expanded')).toBe('false');
});

test('opening can be canceled through the change callback', async () => {
  const changed = vi.fn<NonNullable<React.ComponentProps<typeof Collapsible.Root>['onOpenChange']>>((_open, details) => details.cancel());
  const user = userEvent.setup();
  render(
    <Collapsible.Root aria-label="Details" onOpenChange={changed}>
      <Collapsible.Trigger>Details</Collapsible.Trigger>
      <Collapsible.Panel>Extra information</Collapsible.Panel>
    </Collapsible.Root>,
  );
  await user.click(trigger('Details'));
  expect(changed).toHaveBeenCalledWith(true, expect.objectContaining({ reason: 'trigger-press' }));
  expect(trigger('Details').getAttribute('aria-expanded')).toBe('false');
  expect(screen.queryByText('Extra information')).toBeNull();
});

test('a findable panel forwards beforematch into the open state', async () => {
  render(
    <Collapsible.Root aria-label="Ingredients">
      <Collapsible.Trigger>Ingredients</Collapsible.Trigger>
      <Collapsible.Panel hiddenUntilFound>Cardamom and sea salt</Collapsible.Panel>
    </Collapsible.Root>,
  );
  const panel = screen.getByText('Cardamom and sea salt');
  expect(panel.getAttribute('hidden')).toBe('until-found');
  fireEvent(panel, new Event('beforematch', { bubbles: true }));
  await waitFor(() => expect(trigger('Ingredients').getAttribute('aria-expanded')).toBe('true'));
});

test('custom panel refs and default-open server markup preserve the disclosure relationships', () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <Collapsible.Root aria-label="Summary" defaultOpen>
      <Collapsible.Trigger>Summary</Collapsible.Trigger>
      <Collapsible.Panel ref={ref}>Project summary</Collapsible.Panel>
    </Collapsible.Root>,
  );
  expect(ref.current).toBe(screen.getByText('Project summary'));
  expect(trigger('Summary').getAttribute('aria-controls')).toBe(ref.current?.id);

  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(
    <Collapsible.Root defaultOpen>
      <Collapsible.Trigger>Summary</Collapsible.Trigger>
      <Collapsible.Panel>Project summary</Collapsible.Panel>
    </Collapsible.Root>,
  );
  const button = host.querySelector('button')!;
  const panel = host.querySelector('[data-slot="collapsible-panel"]')!;
  expect(button.getAttribute('aria-expanded')).toBe('true');
  expect(button.getAttribute('aria-controls')).toBe(panel.id);
  expect(panel.textContent).toBe('Project summary');
});

test('an agent can open both panels, edit the kept field, and close it without losing its value', async () => {
  render(<CollapsibleDemo />);
  const components = agent.snapshot().filter((entry) =>
    !entry.offPage && entry.component !== 'more' && entry.component !== 'closed',
  );
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
  const labels = components.map((entry) => entry.label);
  for (const label of ['Project details', 'Delivery options', 'Advanced settings']) {
    expect(labels).toContain(label);
  }

  const open = await agent.act({ steps: [
    { ref: 'Project details', action: 'setOpen', args: [true] },
    { ref: 'Delivery options', action: 'setOpen', args: [true] },
    { ref: 'Delivery note', action: 'setValue', args: ['Use the side entrance.'] },
  ] });
  expect(open).toMatchObject({ ok: true });
  expect(screen.getByText('Sophia Chen')).toBeTruthy();
  expect(screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Delivery note' }).value).toBe('Use the side entrance.');

  const close = await agent.act({ steps: [{ ref: 'Delivery options', action: 'setOpen', args: [false] }] });
  expect(close).toMatchObject({ ok: true });
  await waitFor(() => expect(screen.queryByRole('textbox', { name: 'Delivery note' })).toBeNull());
  const reopen = await agent.act({ steps: [{ ref: 'Delivery options', action: 'setOpen', args: [true] }] });
  expect(reopen).toMatchObject({ ok: true });
  expect(screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Delivery note' }).value).toBe('Use the side entrance.');
});
