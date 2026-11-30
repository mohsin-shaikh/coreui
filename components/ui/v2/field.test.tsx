import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import FieldDemo from '@/components/demos/v2/field-demo';
import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';

const agent = createAgent();

test('the demo connects field and set names, descriptions, and required semantics', async () => {
  const user = userEvent.setup();
  render(<FieldDemo />);
  const email = await screen.findByRole<HTMLInputElement>('textbox', { name: 'Email' });
  const bio = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'About you' });
  const profile = screen.getByRole('group', { name: 'Profile' });
  expect(profile.getAttribute('aria-describedby')).toBe(screen.getByText('Manage your public profile and contact details.').id);
  expect(email.getAttribute('aria-describedby')).toBe(screen.getByText("We'll send account notifications here.").id);
  expect(bio.getAttribute('aria-describedby')).toBe(screen.getByText('Optional. Keep it under 280 characters.').id);
  expect(email.required).toBe(true);
  expect(bio.maxLength).toBe(280);
  expect(email.name).toBe('email');
  expect(bio.name).toBe('bio');
  expect(email.hasAttribute('aria-disabled')).toBe(false);
  expect(email.hasAttribute('data-invalid')).toBe(false);
  expect(screen.getByText('*').getAttribute('aria-hidden')).toBe('true');
  await user.click(screen.getByText('Email'));
  expect(document.activeElement).toBe(email);
  await user.click(screen.getByText('About you'));
  expect(document.activeElement).toBe(bio);
});

test('empty and malformed submissions show the matching error, then corrections submit and reset', async () => {
  const user = userEvent.setup();
  render(<FieldDemo />);
  const email = await screen.findByRole<HTMLInputElement>('textbox', { name: 'Email' });
  expect(screen.queryByText('Enter your email address.', { selector: '[data-slot="field-error"]' })).toBeNull();
  await user.click(screen.getByRole('button', { name: 'Save profile' }));
  const missing = await screen.findByText('Enter your email address.', { selector: '[data-slot="field-error"]' });
  expect(email.getAttribute('aria-invalid')).toBe('true');
  expect(email.getAttribute('aria-describedby')?.split(' ')).toContain(missing.id);
  expect(document.activeElement).toBe(email);
  expect(screen.queryByText('Enter a valid email address.', { selector: '[data-slot="field-error"]' })).toBeNull();
  await user.type(email, 'invalid');
  const mismatch = await screen.findByText('Enter a valid email address.', { selector: '[data-slot="field-error"]' });
  expect(screen.queryByText('Enter your email address.', { selector: '[data-slot="field-error"]' })).toBeNull();
  expect(email.getAttribute('aria-describedby')?.split(' ')).toContain(mismatch.id);
  await user.clear(email);
  await user.type(email, 'sophia@example.com');
  await waitFor(() => expect(email.hasAttribute('data-invalid')).toBe(false));
  expect(screen.queryByText('Enter a valid email address.', { selector: '[data-slot="field-error"]' })).toBeNull();
  expect(email.getAttribute('aria-describedby')).toBe(screen.getByText("We'll send account notifications here.").id);
  await user.click(screen.getByRole('button', { name: 'Save profile' }));
  expect(screen.getByRole('status', { name: 'Form result' }).textContent).toBe('Profile saved for sophia@example.com.');
  const form = email.form!;
  expect(new FormData(form).get('email')).toBe('sophia@example.com');
  expect(new FormData(form).has('account')).toBe(false);
  await user.click(screen.getByRole('button', { name: 'Reset' }));
  await waitFor(() => expect(email.value).toBe(''));
  expect(screen.getByRole('status', { name: 'Form result' }).textContent).toBe('');
  expect(screen.queryByText('Enter your email address.', { selector: '[data-slot="field-error"]' })).toBeNull();
  expect(email.hasAttribute('data-invalid')).toBe(false);
  await user.click(screen.getByRole('button', { name: 'Save profile' }));
  await screen.findByText('Enter your email address.', { selector: '[data-slot="field-error"]' });
  await user.click(screen.getByRole('button', { name: 'Reset' }));
  await waitFor(() => expect(screen.queryByText('Enter your email address.', { selector: '[data-slot="field-error"]' })).toBeNull());
  expect(email.hasAttribute('aria-invalid')).toBe(false);
});

test('a checkbox uses its field label and description, and disabled fields stay unavailable', async () => {
  const user = userEvent.setup();
  render(<FieldDemo />);
  const checkbox = await screen.findByRole('checkbox', { name: 'Product updates' });
  expect(checkbox.getAttribute('aria-describedby')).toBe(screen.getByText('Get occasional news about new components.').id);
  await user.click(screen.getByText('Product updates'));
  expect(checkbox.getAttribute('aria-checked')).toBe('true');
  await user.click(checkbox);
  expect(checkbox.getAttribute('aria-checked')).toBe('false');
  await user.keyboard(' ');
  expect(checkbox.getAttribute('aria-checked')).toBe('true');
  const account = screen.getByRole<HTMLInputElement>('textbox', { name: 'Account ID' });
  expect(account.disabled).toBe(true);
  expect(screen.getByText('Account ID').hasAttribute('data-disabled')).toBe(true);
  expect(screen.getByText('Your account ID cannot be changed.').hasAttribute('data-disabled')).toBe(true);
  await user.click(screen.getByText('Account ID'));
  expect(document.activeElement).not.toBe(account);
  await user.tab();
  expect(document.activeElement).not.toBe(account);
});

test('external errors and custom renders preserve state classes, refs, and field associations', async () => {
  const labelRef = createRef<HTMLLabelElement>();
  const rootRef = createRef<HTMLDivElement>();
  const descriptionRef = createRef<HTMLSpanElement>();
  const errorRef = createRef<HTMLDivElement>();
  const fixture = (invalid?: boolean) => (
    <Field.Root ref={rootRef} invalid={invalid} className={(state) => state.invalid ? 'external-invalid' : 'external-valid'}>
      <Field.Label ref={labelRef} className={() => 'custom-label'}>{(state) => state.required ? 'Work email' : 'Email'}</Field.Label>
      <Input.Root><Input.Control defaultValue="taken@example.com" required /></Input.Root>
      <Field.Description render={<span ref={descriptionRef} />} className={() => 'custom-description'}>Use your work address.</Field.Description>
      {invalid && <Field.Error match ref={errorRef} className={() => 'custom-error'}>That email is already registered.</Field.Error>}
    </Field.Root>
  );
  const { rerender } = render(fixture(true));
  const input = await screen.findByRole('textbox', { name: 'Work email' });
  const error = screen.getByText('That email is already registered.');
  expect(input.getAttribute('aria-invalid')).toBe('true');
  expect(input.getAttribute('aria-describedby')?.split(' ')).toContain(error.id);
  expect(rootRef.current?.classList.contains('external-invalid')).toBe(true);
  expect(labelRef.current?.classList.contains('custom-label')).toBe(true);
  expect(descriptionRef.current?.tagName).toBe('SPAN');
  expect(descriptionRef.current?.classList.contains('custom-description')).toBe(true);
  expect(errorRef.current?.classList.contains('custom-error')).toBe(true);
  rerender(fixture());
  await waitFor(() => expect(screen.queryByText('That email is already registered.')).toBeNull());
  expect(rootRef.current?.classList.contains('external-valid')).toBe(true);
  expect(input.getAttribute('aria-describedby')).toBe(descriptionRef.current?.id);
});

test('disabled field sets name and describe their group and omit values from forms', async () => {
  const setRef = createRef<HTMLFieldSetElement>();
  const legendRef = createRef<HTMLLegendElement>();
  render(
    <form>
      <Field.Set disabled ref={setRef} className={(state) => state.disabled ? 'disabled-set' : ''}>
        <Field.Legend ref={legendRef} className={() => 'custom-legend'}>Billing address</Field.Legend>
        <Field.Description>Use the address on your invoice.</Field.Description>
        <Field.Group render={<section />} className={() => 'custom-group'}>
          <Field.Root name="city">
            <Field.Label>City</Field.Label>
            <Input.Root><Input.Control defaultValue="Pune" /></Input.Root>
          </Field.Root>
        </Field.Group>
      </Field.Set>
    </form>,
  );
  const city = await screen.findByRole<HTMLInputElement>('textbox', { name: 'City' });
  const set = screen.getByRole('group', { name: 'Billing address' });
  expect(setRef.current).toBe(set);
  expect(setRef.current?.disabled).toBe(true);
  expect(set.classList.contains('disabled-set')).toBe(true);
  expect(legendRef.current?.classList.contains('custom-legend')).toBe(true);
  expect(screen.getByText('City').hasAttribute('data-disabled')).toBe(true);
  expect(set.getAttribute('aria-describedby')).toBe(screen.getByText('Use the address on your invoice.').id);
  expect(city.closest('section')?.classList.contains('custom-group')).toBe(true);
  expect(new FormData(city.form!).has('city')).toBe(false);
});

test('native control fallback supports render, refs, validation, and the browser message', async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLSelectElement>();
  render(
    <form>
      <Field.Root name="department">
        <Field.Label>Department</Field.Label>
        <Field.Control render={<select ref={ref} />} required defaultValue="" className={(state) => state.invalid ? 'invalid-control' : 'valid-control'}>
          <option value="">Choose a department</option>
          <option value="design">Design</option>
        </Field.Control>
        <Field.Error />
      </Field.Root>
      <button type="submit">Send</button>
    </form>,
  );
  const select = await screen.findByRole<HTMLSelectElement>('combobox', { name: 'Department' });
  expect(ref.current).toBe(select);
  await user.click(screen.getByRole('button', { name: 'Send' }));
  expect(await screen.findByText(select.validationMessage)).toBeTruthy();
  expect(select.classList.contains('invalid-control')).toBe(true);
  expect(select.name).toBe('department');
  await user.selectOptions(select, 'design');
  await waitFor(() => expect(select.classList.contains('valid-control')).toBe(true));
  expect(new FormData(select.form!).get('department')).toBe('design');
});

test('server markup preserves native fieldset, legend, control constraints, and content', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(
    <Field.Set disabled>
      <Field.Legend>Shipping</Field.Legend>
      <Field.Root name="postal">
        <Field.Label>Postal code</Field.Label>
        <Field.Control required defaultValue="411001" />
        <Field.Description>Six digits.</Field.Description>
      </Field.Root>
    </Field.Set>,
  );
  expect(within(host).getByRole('group', { name: 'Shipping' })).toBeTruthy();
  expect(host.querySelector('fieldset')?.disabled).toBe(true);
  expect(host.querySelector('input')?.required).toBe(true);
  expect(host.querySelector('input')?.value).toBe('411001');
  expect(host.textContent).toContain('Postal code');
  expect(host.textContent).toContain('Six digits.');
});

test('an agent finds the named fields and can fill and submit the profile', async () => {
  render(<FieldDemo />);
  await screen.findByRole('textbox', { name: 'Email' });
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = components.map((entry) => entry.label);
  for (const label of ['Email', 'About you', 'Product updates', 'Account ID', 'Save profile', 'Reset']) expect(labels).toContain(label);
  const result = await agent.act({ steps: [
    { ref: 'Email', action: 'setValue', args: ['sophia@example.com'] },
    { ref: 'About you', action: 'setValue', args: ['Designer at CoreUI'] },
    { ref: 'Product updates', action: 'setChecked', args: [true] },
    { ref: 'Save profile', action: 'press' },
  ] });
  expect(result).toMatchObject({ ok: true });
  expect(screen.getByRole<HTMLInputElement>('textbox', { name: 'Email' }).value).toBe('sophia@example.com');
  expect(screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'About you' }).value).toBe('Designer at CoreUI');
  expect(screen.getByRole('checkbox', { name: 'Product updates' }).getAttribute('aria-checked')).toBe('true');
  expect(screen.getByRole('status', { name: 'Form result' }).textContent).toBe('Profile saved for sophia@example.com.');
});
