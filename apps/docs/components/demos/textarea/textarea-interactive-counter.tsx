'use client';

import * as React from 'react';

import * as Textarea from '@coreui/ui-v1/textarea';

export default function TextareaInteractiveCounter() {
  const [value, setValue] = React.useState('');

  return (
    <div className='mx-auto w-full max-w-96'>
      <Textarea.Root
        placeholder='Jot down your thoughts...'
        value={value}
        onChange={(e) => setValue(e.target.value)}
      >
        <Textarea.CharCounter current={value.length} max={200} />
      </Textarea.Root>
    </div>
  );
}

export const code = `'use client';

import * as React from 'react';

import * as Textarea from '@coreui/ui-v1/textarea';

export function TextareaInteractiveCounter() {
  const [value, setValue] = React.useState('');

  return (
    <div className='mx-auto w-full max-w-96'>
      <Textarea.Root
        placeholder='Jot down your thoughts...'
        value={value}
        onChange={(e) => setValue(e.target.value)}
      >
        <Textarea.CharCounter current={value.length} max={200} />
      </Textarea.Root>
    </div>
  );
}`;
