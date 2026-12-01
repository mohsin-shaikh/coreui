import * as Field from '@coreui/ui/field';
import * as Textarea from '@coreui/ui/textarea';

export default function TextareaDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root placeholder="Jot down your thoughts..." />
    </Field.Root>
  );
}

export const code = `import * as Field from '@coreui/ui/field';
import * as Textarea from '@coreui/ui/textarea';

export function TextareaDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root placeholder="Jot down your thoughts..." />
    </Field.Root>
  );
}`;
