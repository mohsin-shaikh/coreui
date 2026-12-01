'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as PasswordInput from '@/components/ui/v2/password-input';

export default function PasswordInputDemo() {
  const [result, setResult] = useState('');

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setResult('Password meets the example requirements.');
      }}
      onReset={() => setResult('')}
    >
      <Field.Root name="password">
        <Field.Label>Create password</Field.Label>
        <PasswordInput.Root required autoComplete="new-password">
          <PasswordInput.Control placeholder="Enter a password" pattern=".{8,}" />
          <PasswordInput.Toggle />
        </PasswordInput.Root>
        <Field.Description>Use at least 8 characters. This example does not save your password.</Field.Description>
        <Field.Error match="valueMissing">Enter a password.</Field.Error>
        <Field.Error match="patternMismatch">Use at least 8 characters.</Field.Error>
      </Field.Root>
      <Field.Root name="access-code">
        <Field.Label>Shared access code</Field.Label>
        <PasswordInput.Root defaultValue="demo-access-42" readOnly autoComplete="off">
          <PasswordInput.Control />
          <PasswordInput.Toggle aria-label="Show access code" />
        </PasswordInput.Root>
        <Field.Description>An example value you can reveal, but cannot edit.</Field.Description>
      </Field.Root>
      <Field.Root name="managed-password" disabled>
        <Field.Label>Managed password</Field.Label>
        <PasswordInput.Root defaultValue="managed-example" autoComplete="off">
          <PasswordInput.Control />
          <PasswordInput.Toggle aria-label="Show managed password" />
        </PasswordInput.Root>
        <Field.Description>Your administrator manages this password.</Field.Description>
      </Field.Root>
      <div className="flex gap-3">
        <Button.Root type="submit">Check password</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset password</Button.Root>
      </div>
      <output aria-label="Password result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as PasswordInput from '@/components/ui/v2/password-input';

export function PasswordInputDemo() {
  const [result, setResult] = useState('');

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setResult('Password meets the example requirements.');
      }}
      onReset={() => setResult('')}
    >
      <Field.Root name="password">
        <Field.Label>Create password</Field.Label>
        <PasswordInput.Root required autoComplete="new-password">
          <PasswordInput.Control placeholder="Enter a password" pattern=".{8,}" />
          <PasswordInput.Toggle />
        </PasswordInput.Root>
        <Field.Description>Use at least 8 characters. This example does not save your password.</Field.Description>
        <Field.Error match="valueMissing">Enter a password.</Field.Error>
        <Field.Error match="patternMismatch">Use at least 8 characters.</Field.Error>
      </Field.Root>
      <Field.Root name="access-code">
        <Field.Label>Shared access code</Field.Label>
        <PasswordInput.Root defaultValue="demo-access-42" readOnly autoComplete="off">
          <PasswordInput.Control />
          <PasswordInput.Toggle aria-label="Show access code" />
        </PasswordInput.Root>
        <Field.Description>An example value you can reveal, but cannot edit.</Field.Description>
      </Field.Root>
      <Field.Root name="managed-password" disabled>
        <Field.Label>Managed password</Field.Label>
        <PasswordInput.Root defaultValue="managed-example" autoComplete="off">
          <PasswordInput.Control />
          <PasswordInput.Toggle aria-label="Show managed password" />
        </PasswordInput.Root>
        <Field.Description>Your administrator manages this password.</Field.Description>
      </Field.Root>
      <div className="flex gap-3">
        <Button.Root type="submit">Check password</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset password</Button.Root>
      </div>
      <output aria-label="Password result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}`;
