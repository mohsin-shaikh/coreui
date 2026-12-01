import * as Field from '@coreui/ui/field';
import * as Input from '@coreui/ui/input';

export default function InputHasErrorDemo() {
  return (
    <Field.Root invalid className="w-full max-w-sm">
      <Field.Label>Email</Field.Label>
      <Input.Root>
        <Input.Control type="email" defaultValue="hello@" />
      </Input.Root>
      <Field.Error>Enter a valid email address.</Field.Error>
    </Field.Root>
  );
}

export const code = `import * as Field from '@coreui/ui/field';
import * as Input from '@coreui/ui/input';

export function InputHasErrorDemo() {
  return (
    <Field.Root invalid className="w-full max-w-sm">
      <Field.Label>Email</Field.Label>
      <Input.Root>
        <Input.Control type="email" defaultValue="hello@" />
      </Input.Root>
      <Field.Error>Enter a valid email address.</Field.Error>
    </Field.Root>
  );
}`;
