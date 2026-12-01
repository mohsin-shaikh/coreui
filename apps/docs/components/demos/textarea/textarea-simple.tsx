import * as Textarea from '@coreui/ui-v1/textarea';

export default function TextareaSimple() {
  return (
    <div className='mx-auto w-full max-w-96'>
      <Textarea.Root placeholder='Jot down your thoughts...' simple />
    </div>
  );
}

export const code = `import * as Textarea from '@coreui/ui-v1/textarea';

export function TextareaSimple() {
  return (
    <div className='mx-auto w-full max-w-96'>
      <Textarea.Root placeholder='Jot down your thoughts...' simple />
    </div>
  );
}`;
