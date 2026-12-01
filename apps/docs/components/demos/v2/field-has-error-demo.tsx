import * as Field from '@coreui/ui/field';
import * as Input from '@coreui/ui/input';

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

export const code = `import * as Field from '@coreui/ui/field';
import * as Input from '@coreui/ui/input';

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
