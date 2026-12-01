import * as Textarea from '@coreui/ui-v1/textarea';

export default function TextareaHasError() {
  return (
    <div className='mx-auto w-full max-w-96'>
      <Textarea.Root placeholder='Jot down your thoughts...' hasError>
        <Textarea.CharCounter current={78} max={200} />
      </Textarea.Root>
    </div>
  );
}

export const code = `import * as Textarea from '@coreui/ui-v1/textarea';

export function TextareaHasError() {
  return (
    <div className='mx-auto w-full max-w-96'>
      <Textarea.Root placeholder='Jot down your thoughts...' hasError>
        <Textarea.CharCounter current={78} max={200} />
      </Textarea.Root>
    </div>
  );
}`;
