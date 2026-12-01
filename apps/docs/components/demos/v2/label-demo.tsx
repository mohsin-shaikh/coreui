'use client';

import { useId } from 'react';

import * as Checkbox from '@coreui/ui/checkbox';
import * as Input from '@coreui/ui/input';
import * as Label from '@coreui/ui/label';
import * as Radio from '@coreui/ui/radio';

export default function LabelDemo() {
  const id = useId();

  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label.Root htmlFor={`${id}-email`}>Email<Label.Asterisk /></Label.Root>
        <Input.Root>
          <Input.Control id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="hello@zuupee.com" required />
        </Input.Root>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label.Root htmlFor={`${id}-company`}>Company{' '}<Label.Sub>(optional)</Label.Sub></Label.Root>
        <Input.Root>
          <Input.Control id={`${id}-company`} name="company" autoComplete="organization" placeholder="Company name" />
        </Input.Root>
      </div>
      <Label.Root className="gap-2">
        <Checkbox.Root name="updates" />
        Email updates
      </Label.Root>
      <div className="flex flex-col gap-2">
        <Label.Root htmlFor={`${id}-plan`}>Plan</Label.Root>
        <Radio.Group id={`${id}-plan`} name="plan" defaultValue="pro">
          <Label.Root className="gap-2"><Radio.Item value="free" />Free</Label.Root>
          <Label.Root className="gap-2"><Radio.Item value="pro" />Pro</Label.Root>
        </Radio.Group>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label.Root htmlFor={`${id}-account`} disabled>Account ID</Label.Root>
        <Input.Root>
          <Input.Control id={`${id}-account`} defaultValue="CU-1042" disabled />
        </Input.Root>
      </div>
    </div>
  );
}

export const code = `'use client';

import { useId } from 'react';

import * as Checkbox from '@coreui/ui/checkbox';
import * as Input from '@coreui/ui/input';
import * as Label from '@coreui/ui/label';
import * as Radio from '@coreui/ui/radio';

export function LabelDemo() {
  const id = useId();

  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label.Root htmlFor={\`\${id}-email\`}>Email<Label.Asterisk /></Label.Root>
        <Input.Root>
          <Input.Control id={\`\${id}-email\`} name="email" type="email" autoComplete="email" placeholder="hello@zuupee.com" required />
        </Input.Root>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label.Root htmlFor={\`\${id}-company\`}>Company{' '}<Label.Sub>(optional)</Label.Sub></Label.Root>
        <Input.Root>
          <Input.Control id={\`\${id}-company\`} name="company" autoComplete="organization" placeholder="Company name" />
        </Input.Root>
      </div>
      <Label.Root className="gap-2">
        <Checkbox.Root name="updates" />
        Email updates
      </Label.Root>
      <div className="flex flex-col gap-2">
        <Label.Root htmlFor={\`\${id}-plan\`}>Plan</Label.Root>
        <Radio.Group id={\`\${id}-plan\`} name="plan" defaultValue="pro">
          <Label.Root className="gap-2"><Radio.Item value="free" />Free</Label.Root>
          <Label.Root className="gap-2"><Radio.Item value="pro" />Pro</Label.Root>
        </Radio.Group>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label.Root htmlFor={\`\${id}-account\`} disabled>Account ID</Label.Root>
        <Input.Root>
          <Input.Control id={\`\${id}-account\`} defaultValue="CU-1042" disabled />
        </Input.Root>
      </div>
    </div>
  );
}`;
