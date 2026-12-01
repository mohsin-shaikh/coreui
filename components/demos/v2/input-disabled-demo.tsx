import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';

export default function InputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>Workspace URL</Field.Label>
      <Input.Root>
        <Input.Control defaultValue="zuupee.com/acme" />
      </Input.Root>
    </Field.Root>
  );
}

export const code = `import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';

export function InputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>Workspace URL</Field.Label>
      <Input.Root>
        <Input.Control defaultValue="zuupee.com/acme" />
      </Input.Root>
    </Field.Root>
  );
}`;
