'use client';

import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@ui-sdk/react/field';

import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof Field>) {
  return (
    <Field
      className={(state) => cn(
        'flex min-w-0 flex-col gap-1.5',
        'data-invalid:[&_[data-slot=input-group]]:before:ring-error-base',
        'data-invalid:[&_[data-slot=textarea]]:ring-error-base',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Label({ className, children, ...props }: React.ComponentProps<typeof FieldLabel>) {
  return (
    <FieldLabel
      className={(state) => cn(
        'group/field-label inline-flex cursor-pointer items-center gap-1 text-label-sm text-text-strong-950',
        'data-invalid:text-error-base',
        'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === 'function' ? children(state) : children}
          {state.required && (
            <span aria-hidden="true" className="text-primary-base group-data-invalid/field-label:text-error-base group-data-disabled/field-label:text-text-disabled-300">*</span>
          )}
        </>
      )}
    </FieldLabel>
  );
}

function Description({ className, ...props }: React.ComponentProps<typeof FieldDescription>) {
  return (
    <FieldDescription
      className={(state) => cn(
        'text-paragraph-xs text-text-sub-600 data-disabled:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Error({ className, ...props }: React.ComponentProps<typeof FieldError>) {
  return (
    <FieldError
      className={(state) => cn(
        'text-paragraph-xs text-error-base data-disabled:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Control({ className, ...props }: React.ComponentProps<typeof FieldControl>) {
  return (
    <FieldControl
      className={(state) => cn(
        'h-10 w-full rounded-10 bg-bg-white-0 px-3 text-paragraph-sm text-text-strong-950 shadow-regular-xs outline-none',
        'ring-1 ring-inset ring-stroke-soft-200 placeholder:text-text-sub-600',
        'transition duration-200 ease-out hover:bg-bg-weak-50',
        'focus:bg-bg-white-0 focus:shadow-button-important-focus focus:ring-stroke-strong-950',
        'data-invalid:ring-error-base',
        'disabled:bg-bg-weak-50 disabled:text-text-disabled-300 disabled:shadow-none disabled:ring-transparent disabled:placeholder:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Set({ className, ...props }: React.ComponentProps<typeof FieldSet>) {
  return (
    <FieldSet
      className={(state) => cn(
        'flex min-w-0 flex-col gap-3',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Legend({ className, ...props }: React.ComponentProps<typeof FieldLegend>) {
  return (
    <FieldLegend
      className={(state) => cn(
        'mb-1 text-label-sm text-text-strong-950 data-disabled:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Group({ className, ...props }: React.ComponentProps<typeof FieldGroup>) {
  return (
    <FieldGroup
      className={(state) => cn(
        'flex min-w-0 flex-col gap-5',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

export { Root, Label, Description, Error, Control, Set, Legend, Group };
export { useFieldControl } from '@ui-sdk/react/field';
