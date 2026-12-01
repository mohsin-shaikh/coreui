import * as Textarea from '@coreui/ui/textarea';

export default function TextareaSimpleDemo() {
  return <Textarea.Root aria-label="Notes" placeholder="Jot down your thoughts..." className="max-w-96" />;
}

export const code = `import * as Textarea from '@coreui/ui/textarea';

export function TextareaSimpleDemo() {
  return <Textarea.Root aria-label="Notes" placeholder="Jot down your thoughts..." className="max-w-96" />;
}`;
