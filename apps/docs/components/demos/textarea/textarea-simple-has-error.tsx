import * as Textarea from '@coreui/ui-v1/textarea';

export default function TextareaSimpleHasError() {
  return (
    <div className='mx-auto w-full max-w-96'>
      <Textarea.Root placeholder='Jot down your thoughts...' simple hasError />
    </div>
  );
}

export const code = `import * as Textarea from '@coreui/ui-v1/textarea';

export function TextareaSimpleHasError() {
  return (
    <div className='mx-auto w-full max-w-96'>
      <Textarea.Root placeholder='Jot down your thoughts...' simple hasError />
    </div>
  );
}`;
