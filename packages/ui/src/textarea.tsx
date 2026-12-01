'use client';

import { Textarea } from '@ui-sdk/react/textarea';

import { cn } from '@coreui/utils/cn';

function Root({
  className,
  ...props
}: React.ComponentProps<typeof Textarea>) {
  return (
    <Textarea
      className={(state) => cn(
        'block min-h-28 w-full resize-none rounded-xl bg-bg-white-0 px-3 py-2.5 text-paragraph-sm text-text-strong-950 shadow-regular-xs outline-none',
        'ring-1 ring-inset ring-stroke-soft-200',
        'transition duration-200 ease-out',
        'placeholder:text-text-sub-600',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'focus:bg-bg-white-0 focus:shadow-button-important-focus focus:ring-stroke-strong-950',
        'disabled:bg-bg-weak-50 disabled:text-text-disabled-300 disabled:shadow-none disabled:ring-transparent disabled:placeholder:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

export { Root };
export { createInputController } from '@ui-sdk/react/textarea';
