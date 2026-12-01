import * as Field from '@/components/ui/v2/field';
import * as PasswordInput from '@/components/ui/v2/password-input';

export default function PasswordInputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>Password</Field.Label>
      <PasswordInput.Root disabled defaultValue="correct horse">
        <PasswordInput.Control />
        <PasswordInput.Toggle />
      </PasswordInput.Root>
    </Field.Root>
  );
}

export const code = `import * as Field from '@/components/ui/v2/field';
import * as PasswordInput from '@/components/ui/v2/password-input';

export function PasswordInputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>Password</Field.Label>
      <PasswordInput.Root disabled defaultValue="correct horse">
        <PasswordInput.Control />
        <PasswordInput.Toggle />
      </PasswordInput.Root>
    </Field.Root>
  );
}`;
