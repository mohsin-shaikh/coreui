'use client';

import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from '@ui-sdk/react/password-input';

import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof PasswordInput>) {
  return (
    <PasswordInput
      className={(state) => cn(
        'relative isolate flex h-10 w-full min-w-0 items-center rounded-10 bg-bg-white-0 shadow-regular-xs',
        'transition duration-200 ease-out',
        'before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:ring-1 before:ring-inset before:ring-stroke-soft-200',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'has-[input:focus-visible]:bg-bg-white-0 has-[input:focus-visible]:shadow-button-important-focus has-[input:focus-visible]:before:ring-stroke-strong-950',
        'has-[[aria-invalid=true]]:before:ring-error-base has-[[aria-invalid=true]]:focus-within:before:ring-error-base',
        'data-disabled:bg-bg-weak-50 data-disabled:shadow-none data-disabled:before:ring-transparent',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Control({ className, ...props }: React.ComponentProps<typeof PasswordInputControl>) {
  return (
    <PasswordInputControl
      className={(state) => cn(
        'h-full w-full min-w-0 bg-transparent px-3 text-paragraph-sm text-text-strong-950 outline-none',
        'placeholder:text-text-sub-600 disabled:text-text-disabled-300 disabled:placeholder:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Toggle({ className, children, ...props }: React.ComponentProps<typeof PasswordInputToggle>) {
  return (
    <PasswordInputToggle
      aria-label="Show password"
      className={(state) => cn(
        'relative me-1 inline-flex size-8 shrink-0 items-center justify-center rounded-md text-text-sub-600 outline-none',
        'transition-colors duration-200 ease-out hover:bg-bg-soft-200 hover:text-text-strong-950',
        'focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children ?? ((state) => (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M2 10s3-5.5 8-5.5S18 10 18 10s-3 5.5-8 5.5S2 10 2 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          {state.visible && <path d="m3 3 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
        </svg>
      ))}
    </PasswordInputToggle>
  );
}

export { Root, Control, Toggle };
export { createPasswordInputController } from '@ui-sdk/react/password-input';
