import * as Field from '@coreui/ui/field';
import * as Input from '@coreui/ui/input';

export default function FieldDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>Workspace ID</Field.Label>
      <Input.Root>
        <Input.Control defaultValue="ws_29fk3" />
      </Input.Root>
      <Field.Description>Assigned when the workspace was created.</Field.Description>
    </Field.Root>
  );
}

export const code = `import * as Field from '@coreui/ui/field';
import * as Input from '@coreui/ui/input';

export function FieldDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>Workspace ID</Field.Label>
      <Input.Root>
        <Input.Control defaultValue="ws_29fk3" />
      </Input.Root>
      <Field.Description>Assigned when the workspace was created.</Field.Description>
    </Field.Root>
  );
}`;
