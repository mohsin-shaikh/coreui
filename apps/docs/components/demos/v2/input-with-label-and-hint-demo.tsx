import * as Field from '@coreui/ui/field';
import * as Input from '@coreui/ui/input';

export default function InputWithLabelAndHintDemo() {
  return (
    <Field.Root className="w-full max-w-sm">
      <Field.Label>Email</Field.Label>
      <Input.Root>
        <Input.Control type="email" placeholder="hello@zuupee.com" />
      </Input.Root>
      <Field.Description>We'll send account notifications here.</Field.Description>
    </Field.Root>
  );
}

export const code = `import * as Field from '@coreui/ui/field';
import * as Input from '@coreui/ui/input';

export function InputWithLabelAndHintDemo() {
  return (
    <Field.Root className="w-full max-w-sm">
      <Field.Label>Email</Field.Label>
      <Input.Root>
        <Input.Control type="email" placeholder="hello@zuupee.com" />
      </Input.Root>
      <Field.Description>We'll send account notifications here.</Field.Description>
    </Field.Root>
  );
}`;
