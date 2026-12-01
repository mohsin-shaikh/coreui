import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';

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

export const code = `import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';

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
