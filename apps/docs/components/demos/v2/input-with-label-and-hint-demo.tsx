import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';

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

export const code = `import * as Field from '@/components/ui/v2/field';
import * as Input from '@/components/ui/v2/input';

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
