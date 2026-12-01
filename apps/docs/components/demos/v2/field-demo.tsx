'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Checkbox from '@/components/ui/v2/checkbox';
import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';
import * as Textarea from '@/components/ui/v2/textarea';

export default function FieldDemo() {
  const [result, setResult] = useState('');

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setResult('Profile saved for ' + data.get('email') + '.');
      }}
      onReset={() => setResult('')}
    >
      <Field.Set>
        <Field.Legend>Profile</Field.Legend>
        <Field.Description>Manage your public profile and contact details.</Field.Description>
        <Field.Group>
          <Field.Root name="email">
            <Field.Label>Email</Field.Label>
            <Input.Root>
              <Input.Control type="email" autoComplete="email" placeholder="hello@zuupee.com" required />
            </Input.Root>
            <Field.Description>We'll send account notifications here.</Field.Description>
            <Field.Error match="valueMissing">Enter your email address.</Field.Error>
            <Field.Error match="typeMismatch">Enter a valid email address.</Field.Error>
          </Field.Root>
          <Field.Root name="bio">
            <Field.Label>About you</Field.Label>
            <Textarea.Root maxLength={280} placeholder="Tell us a little about yourself" />
            <Field.Description>Optional. Keep it under 280 characters.</Field.Description>
          </Field.Root>
        </Field.Group>
      </Field.Set>
      <Field.Root name="updates">
        <div className="flex items-center gap-2">
          <Checkbox.Root />
          <Field.Label>Product updates</Field.Label>
        </div>
        <Field.Description>Get occasional news about new components.</Field.Description>
      </Field.Root>
      <Field.Root name="account" disabled>
        <Field.Label>Account ID</Field.Label>
        <Input.Root>
          <Input.Control defaultValue="CU-1042" />
        </Input.Root>
        <Field.Description>Your account ID cannot be changed.</Field.Description>
      </Field.Root>
      <div className="flex gap-3">
        <Button.Root type="submit">Save profile</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset</Button.Root>
      </div>
      <output aria-label="Form result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Checkbox from '@/components/ui/v2/checkbox';
import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';
import * as Textarea from '@/components/ui/v2/textarea';

export function FieldDemo() {
  const [result, setResult] = useState('');

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setResult('Profile saved for ' + data.get('email') + '.');
      }}
      onReset={() => setResult('')}
    >
      <Field.Set>
        <Field.Legend>Profile</Field.Legend>
        <Field.Description>Manage your public profile and contact details.</Field.Description>
        <Field.Group>
          <Field.Root name="email">
            <Field.Label>Email</Field.Label>
            <Input.Root>
              <Input.Control type="email" autoComplete="email" placeholder="hello@zuupee.com" required />
            </Input.Root>
            <Field.Description>We'll send account notifications here.</Field.Description>
            <Field.Error match="valueMissing">Enter your email address.</Field.Error>
            <Field.Error match="typeMismatch">Enter a valid email address.</Field.Error>
          </Field.Root>
          <Field.Root name="bio">
            <Field.Label>About you</Field.Label>
            <Textarea.Root maxLength={280} placeholder="Tell us a little about yourself" />
            <Field.Description>Optional. Keep it under 280 characters.</Field.Description>
          </Field.Root>
        </Field.Group>
      </Field.Set>
      <Field.Root name="updates">
        <div className="flex items-center gap-2">
          <Checkbox.Root />
          <Field.Label>Product updates</Field.Label>
        </div>
        <Field.Description>Get occasional news about new components.</Field.Description>
      </Field.Root>
      <Field.Root name="account" disabled>
        <Field.Label>Account ID</Field.Label>
        <Input.Root>
          <Input.Control defaultValue="CU-1042" />
        </Input.Root>
        <Field.Description>Your account ID cannot be changed.</Field.Description>
      </Field.Root>
      <div className="flex gap-3">
        <Button.Root type="submit">Save profile</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset</Button.Root>
      </div>
      <output aria-label="Form result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}`;
