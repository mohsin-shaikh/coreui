import * as Field from '@coreui/ui/field';
import * as Textarea from '@coreui/ui/textarea';

export default function TextareaHasErrorDemo() {
  return (
    <Field.Root invalid className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root defaultValue="Hi" />
      <Field.Error>Write at least 10 characters.</Field.Error>
    </Field.Root>
  );
}

export const code = `import * as Field from '@coreui/ui/field';
import * as Textarea from '@coreui/ui/textarea';

export function TextareaHasErrorDemo() {
  return (
    <Field.Root invalid className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root defaultValue="Hi" />
      <Field.Error>Write at least 10 characters.</Field.Error>
    </Field.Root>
  );
}`;
