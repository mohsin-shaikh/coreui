import * as Field from '@coreui/ui/field';
import * as Textarea from '@coreui/ui/textarea';

export default function TextareaWithLabelAndHintDemo() {
  return (
    <Field.Root className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root placeholder="Jot down your thoughts..." />
      <Field.Description>This is a hint text to help the user.</Field.Description>
    </Field.Root>
  );
}

export const code = `import * as Field from '@coreui/ui/field';
import * as Textarea from '@coreui/ui/textarea';

export function TextareaWithLabelAndHintDemo() {
  return (
    <Field.Root className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root placeholder="Jot down your thoughts..." />
      <Field.Description>This is a hint text to help the user.</Field.Description>
    </Field.Root>
  );
}`;
