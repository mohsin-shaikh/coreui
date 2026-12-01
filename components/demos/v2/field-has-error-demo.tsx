import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';

export default function FieldHasErrorDemo() {
  return (
    <Field.Root invalid className="w-full max-w-sm">
      <Field.Label>Username</Field.Label>
      <Input.Root>
        <Input.Control defaultValue="ab" />
      </Input.Root>
      <Field.Error>Use at least 3 characters.</Field.Error>
    </Field.Root>
  );
}

export const code = `import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';

export function FieldHasErrorDemo() {
  return (
    <Field.Root invalid className="w-full max-w-sm">
      <Field.Label>Username</Field.Label>
      <Input.Root>
        <Input.Control defaultValue="ab" />
      </Input.Root>
      <Field.Error>Use at least 3 characters.</Field.Error>
    </Field.Root>
  );
}`;
