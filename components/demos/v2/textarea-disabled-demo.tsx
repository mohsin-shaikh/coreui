import * as Field from '@/components/ui/v2/field';
import * as Textarea from '@/components/ui/v2/textarea';

export default function TextareaDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root placeholder="Jot down your thoughts..." />
    </Field.Root>
  );
}

export const code = `import * as Field from '@/components/ui/v2/field';
import * as Textarea from '@/components/ui/v2/textarea';

export function TextareaDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root placeholder="Jot down your thoughts..." />
    </Field.Root>
  );
}`;
