import * as Field from '@/components/ui/v2/field';
import * as Textarea from '@/components/ui/v2/textarea';

export default function TextareaWithLabelAndHintDemo() {
  return (
    <Field.Root className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root placeholder="Jot down your thoughts..." />
      <Field.Description>This is a hint text to help the user.</Field.Description>
    </Field.Root>
  );
}

export const code = `import * as Field from '@/components/ui/v2/field';
import * as Textarea from '@/components/ui/v2/textarea';

export function TextareaWithLabelAndHintDemo() {
  return (
    <Field.Root className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root placeholder="Jot down your thoughts..." />
      <Field.Description>This is a hint text to help the user.</Field.Description>
    </Field.Root>
  );
}`;
