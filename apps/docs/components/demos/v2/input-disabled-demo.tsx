import * as Field from '@coreui/ui/field';
import * as Input from '@coreui/ui/input';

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

export const code = `import * as Field from '@coreui/ui/field';
import * as Input from '@coreui/ui/input';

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
