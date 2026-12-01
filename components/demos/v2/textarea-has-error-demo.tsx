import * as Field from '@/components/ui/v2/field';
import * as Textarea from '@/components/ui/v2/textarea';

export default function TextareaHasErrorDemo() {
  return (
    <Field.Root invalid className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root defaultValue="Hi" />
      <Field.Error>Write at least 10 characters.</Field.Error>
    </Field.Root>
  );
}

export const code = `import * as Field from '@/components/ui/v2/field';
import * as Textarea from '@/components/ui/v2/textarea';

export function TextareaHasErrorDemo() {
  return (
    <Field.Root invalid className="w-full max-w-96">
      <Field.Label>Message</Field.Label>
      <Textarea.Root defaultValue="Hi" />
      <Field.Error>Write at least 10 characters.</Field.Error>
    </Field.Root>
  );
}`;
