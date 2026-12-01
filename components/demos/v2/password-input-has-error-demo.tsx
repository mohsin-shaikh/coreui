import * as Field from '@/components/ui/v2/field';
import * as PasswordInput from '@/components/ui/v2/password-input';

export default function PasswordInputHasErrorDemo() {
  return (
    <Field.Root invalid className="w-full max-w-sm">
      <Field.Label>Password</Field.Label>
      <PasswordInput.Root defaultValue="short">
        <PasswordInput.Control />
        <PasswordInput.Toggle />
      </PasswordInput.Root>
      <Field.Error>Use at least 8 characters.</Field.Error>
    </Field.Root>
  );
}

export const code = `import * as Field from '@/components/ui/v2/field';
import * as PasswordInput from '@/components/ui/v2/password-input';

export function PasswordInputHasErrorDemo() {
  return (
    <Field.Root invalid className="w-full max-w-sm">
      <Field.Label>Password</Field.Label>
      <PasswordInput.Root defaultValue="short">
        <PasswordInput.Control />
        <PasswordInput.Toggle />
      </PasswordInput.Root>
      <Field.Error>Use at least 8 characters.</Field.Error>
    </Field.Root>
  );
}`;
