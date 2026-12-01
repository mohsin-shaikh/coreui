'use client';

import {
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from '@ui-sdk/react/otp-input';

import { cn } from '@coreui/utils/cn';

function Root({
  className,
  maxLength = 4,
  hasError = false,
  'aria-invalid': ariaInvalid,
  ...props
}: React.ComponentProps<typeof OTPInput> & { hasError?: boolean }) {
  return (
    <OTPInput
      maxLength={maxLength}
      aria-invalid={hasError ? true : ariaInvalid}
      className={(state) =>
        cn(
          'group/digit-input relative flex w-full items-center gap-2.5',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Group({
  className,
  ...props
}: React.ComponentProps<typeof OTPInputGroup>) {
  return (
    <OTPInputGroup
      className={(state) =>
        cn(
          'flex min-w-0 flex-1 items-center gap-2.5',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Slot({
  className,
  ...props
}: React.ComponentProps<typeof OTPInputSlot>) {
  return (
    <OTPInputSlot
      className={(state) =>
        cn(
          'relative flex h-16 min-w-0 flex-1 items-center justify-center rounded-10 bg-bg-white-0 text-title-h5 text-text-strong-950 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200',
          'transition duration-200 ease-out motion-reduce:transition-none',
          'group-hover/digit-input:bg-bg-weak-50 group-hover/digit-input:shadow-none group-hover/digit-input:ring-transparent',
          'data-active:bg-bg-white-0 data-active:shadow-button-important-focus data-active:ring-stroke-strong-950',
          'group-has-[input[aria-invalid=true]]/digit-input:ring-error-base group-has-[input[aria-invalid=true]]/digit-input:data-active:shadow-button-error-focus',
          'data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300 data-disabled:shadow-none data-disabled:ring-transparent',
          "after:absolute after:hidden after:h-6 after:w-px after:bg-text-strong-950 after:content-[''] data-fake-caret:after:block data-fake-caret:after:animate-pulse motion-reduce:after:animate-none",
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Separator({
  className,
  children = '−',
  ...props
}: React.ComponentProps<typeof OTPInputSeparator>) {
  return (
    <OTPInputSeparator
      className={(state) =>
        cn(
          'shrink-0 text-label-lg text-text-soft-400 data-disabled:text-text-disabled-300',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
    </OTPInputSeparator>
  );
}

export { Root, Group, Slot, Separator };
export { createOTPInputController } from '@ui-sdk/react/otp-input';
