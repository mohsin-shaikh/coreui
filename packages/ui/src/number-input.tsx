'use client';

import { createContext, useContext } from 'react';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from '@ui-sdk/react/number-input';

import { cn } from '@coreui/utils/cn';

const ValueContext = createContext<{ value: number | null; min?: number; max?: number } | null>(null);

function Root({ className, children, ...props }: React.ComponentProps<typeof NumberInput>) {
  return (
    <NumberInput
      className={(state) => cn(
        'flex w-full min-w-0 flex-col gap-1.5',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {(state) => (
        <ValueContext value={{ value: state.value, min: props.min, max: props.max }}>
          {typeof children === 'function' ? children(state) : children}
        </ValueContext>
      )}
    </NumberInput>
  );
}

function Group({ className, ...props }: React.ComponentProps<typeof NumberInputGroup>) {
  return (
    <NumberInputGroup
      className={(state) => cn(
        'relative isolate flex h-10 w-full min-w-0 items-center rounded-10 bg-bg-white-0 p-1 shadow-regular-xs',
        'transition duration-200 ease-out',
        'before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:ring-1 before:ring-inset before:ring-stroke-soft-200',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'has-[input:focus-visible]:bg-bg-white-0 has-[input:focus-visible]:shadow-button-important-focus has-[input:focus-visible]:before:ring-stroke-strong-950',
        'has-[[aria-invalid=true]]:before:ring-error-base',
        'has-[[aria-invalid=true]]:focus-within:before:ring-error-base',
        'data-disabled:bg-bg-weak-50 data-disabled:shadow-none data-disabled:before:ring-transparent',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Control({ className, ...props }: React.ComponentProps<typeof NumberInputControl>) {
  const numeric = useContext(ValueContext);

  return (
    <NumberInputControl
      // ui-sdk keeps a plain text input with only the spinbutton keyboard; we also expose the role and value range.
      role="spinbutton"
      aria-valuenow={numeric?.value ?? undefined}
      aria-valuemin={numeric?.min}
      aria-valuemax={numeric?.max}
      className={(state) => cn(
        'h-full w-full min-w-0 bg-transparent px-2 text-center text-paragraph-sm text-text-strong-950 outline-none',
        'placeholder:text-text-sub-600 disabled:text-text-disabled-300 disabled:placeholder:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

const stepButtonClassName = cn(
  'relative inline-flex size-8 shrink-0 items-center justify-center rounded-md text-text-sub-600 outline-none',
  'transition-colors duration-200 ease-out hover:bg-bg-soft-200 hover:text-text-strong-950',
  'focus-visible:ring-2 focus-visible:ring-primary-base',
  'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent',
);

function Decrement({ className, children, ...props }: React.ComponentProps<typeof NumberInputDecrement>) {
  return (
    <NumberInputDecrement
      aria-label="Decrease value"
      className={(state) => cn(
        stepButtonClassName,
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children ?? <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>}
    </NumberInputDecrement>
  );
}

function Increment({ className, children, ...props }: React.ComponentProps<typeof NumberInputIncrement>) {
  return (
    <NumberInputIncrement
      aria-label="Increase value"
      className={(state) => cn(
        stepButtonClassName,
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children ?? <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12M10 4v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>}
    </NumberInputIncrement>
  );
}

/** Drag it to change the value, like a label in a design tool. `pixelsPerStep` sets the speed. */
function ScrubArea({ className, ...props }: React.ComponentProps<typeof NumberInputScrubArea>) {
  return (
    <NumberInputScrubArea
      className={(state) => cn('cursor-ew-resize touch-none select-none', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

/** The cursor shown while scrubbing. Put an icon inside it. */
function ScrubAreaCursor({ className, ...props }: React.ComponentProps<typeof NumberInputScrubAreaCursor>) {
  return (
    <NumberInputScrubAreaCursor
      className={(state) => cn('pointer-events-none z-50 text-text-strong-950 drop-shadow-sm [&_svg]:size-5', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

export { Root, Group, Control, Decrement, Increment, ScrubArea, ScrubAreaCursor };
export { createNumberInputController } from '@ui-sdk/react/number-input';
