import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';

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

export const code = `import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';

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
