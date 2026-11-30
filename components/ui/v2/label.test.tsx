import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import LabelDemo from '@/components/demos/v2/label-demo';
import * as Input from '@/components/ui/v2/input';
import * as Label from '@/components/ui/v2/label';

const agent = createAgent();

test('native inputs are named and focused without adding the required marker to the name', async () => {
  const user = userEvent.setup();
  render(<LabelDemo />);
  const email = screen.getByRole<HTMLInputElement>('textbox', { name: 'Email' });
  const company = screen.getByRole<HTMLInputElement>('textbox', { name: 'Company (optional)' });
  expect(email.required).toBe(true);
  expect(company.required).toBe(false);
  expect(email.checkValidity()).toBe(false);
  expect(screen.getByText('*').getAttribute('aria-hidden')).toBe('true');
  expect(screen.getByText('Email').hasAttribute('aria-disabled')).toBe(false);

  await user.click(screen.getByText('Email'));
  expect(document.activeElement).toBe(email);
  await user.keyboard('sophia@example.com');
  expect(email.checkValidity()).toBe(true);
  await user.click(screen.getByText('Company'));
  expect(document.activeElement).toBe(company);
});

test('a label wrapping a checkbox names it and toggles it once per press', async () => {
  const user = userEvent.setup();
  render(<LabelDemo />);
  const checkbox = screen.getByRole('checkbox', { name: 'Email updates' });
  expect(checkbox.getAttribute('aria-checked')).toBe('false');
  await user.click(screen.getByText('Email updates'));
  expect(checkbox.getAttribute('aria-checked')).toBe('true');
  await user.click(screen.getByText('Email updates'));
  expect(checkbox.getAttribute('aria-checked')).toBe('false');
});

test('a composite group label names the group and focuses its selected option', async () => {
  const user = userEvent.setup();
  render(<LabelDemo />);
  const group = await screen.findByRole('radiogroup', { name: 'Plan' });
  const pro = within(group).getByRole('radio', { name: 'Pro' });
  await user.click(screen.getByText('Plan'));
  expect(document.activeElement).toBe(pro);

  await user.click(screen.getByText('Free'));
  const free = within(group).getByRole('radio', { name: 'Free' });
  expect(free.getAttribute('aria-checked')).toBe('true');
  await user.click(screen.getByText('Plan'));
  expect(document.activeElement).toBe(free);
  await user.keyboard('{ArrowDown}');
  expect(pro.getAttribute('aria-checked')).toBe('true');
});

test('disabled styling is applied to the label and the disabled field stays unfocusable', async () => {
  const user = userEvent.setup();
  render(<LabelDemo />);
  const label = screen.getByText('Account ID');
  const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'Account ID' });
  expect(label.getAttribute('aria-disabled')).toBe('true');
  expect(label.hasAttribute('disabled')).toBe(false);
  expect(input.disabled).toBe(true);
  await user.click(label);
  expect(document.activeElement).not.toBe(input);
  await user.tab();
  expect(document.activeElement).not.toBe(input);
});

test('custom label elements and refs preserve press behavior and explicit control names', async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLSpanElement>();
  render(
    <>
      <Label.Root htmlFor="nickname" render={<span ref={ref} />} className={() => 'font-bold'}>
        Display name
      </Label.Root>
      <Input.Control id="nickname" aria-label="Nickname" />
    </>,
  );
  const label = screen.getByText('Display name');
  expect(label.tagName).toBe('SPAN');
  expect(ref.current).toBe(label);
  expect(label.classList.contains('font-bold')).toBe(true);
  const input = screen.getByRole('textbox', { name: 'Nickname' });
  expect(screen.queryByRole('textbox', { name: 'Display name' })).toBeNull();
  await user.click(label);
  expect(document.activeElement).toBe(input);
});

test('server markup keeps the native label association and decorative marker', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(
    <>
      <Label.Root htmlFor="server-email">Email<Label.Asterisk /></Label.Root>
      <Input.Control id="server-email" required />
    </>,
  );
  expect(host.querySelector('label')?.getAttribute('for')).toBe('server-email');
  expect(host.querySelector('label span')?.getAttribute('aria-hidden')).toBe('true');
  expect(host.querySelector('input')?.hasAttribute('required')).toBe(true);
  expect(within(host).getByRole('textbox', { name: 'Email' })).toBeTruthy();
});

test('an agent finds the labeled controls and can edit each enabled setting', async () => {
  render(<LabelDemo />);
  await screen.findByRole('radiogroup', { name: 'Plan' });
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
  const labels = components.map((entry) => entry.label);
  for (const label of ['Email', 'Company (optional)', 'Email updates', 'Plan', 'Account ID']) {
    expect(labels).toContain(label);
  }
  const result = await agent.act({ steps: [
    { ref: 'Email', action: 'setValue', args: ['sophia@example.com'] },
    { ref: 'Company (optional)', action: 'setValue', args: ['CoreUI'] },
    { ref: 'Email updates', action: 'setChecked', args: [true] },
    { ref: 'Plan', action: 'setValue', args: ['free'] },
  ] });
  expect(result).toMatchObject({ ok: true });
  expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Email' }).value).toBe('sophia@example.com');
  expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Company (optional)' }).value).toBe('CoreUI');
  expect(screen.getByRole('checkbox', { name: 'Email updates' }).getAttribute('aria-checked')).toBe('true');
  expect(screen.getByRole('radio', { name: 'Free' }).getAttribute('aria-checked')).toBe('true');
});
