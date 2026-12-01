'use client';

import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from '@ui-sdk/react/toolbar';

import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof Toolbar>) {
  return (
    <Toolbar
      className={(state) => cn(
        'flex flex-wrap items-center gap-1.5 rounded-xl bg-bg-white-0 p-1.5 ring-1 ring-inset ring-stroke-soft-200',
        'data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
        'data-disabled:bg-bg-weak-50',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

const itemClassName = cn(
  'inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-2.5 text-label-sm text-text-sub-600 outline-none',
  'transition-colors duration-200 ease-out hover:bg-bg-weak-50 hover:text-text-strong-950',
  'focus-visible:ring-2 focus-visible:ring-primary-base',
  'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent data-disabled:hover:text-text-disabled-300',
);

function Button({ className, ...props }: React.ComponentProps<typeof ToolbarButton>) {
  return (
    <ToolbarButton
      className={(state) => cn(
        itemClassName,
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Link({ className, ...props }: React.ComponentProps<typeof ToolbarLink>) {
  return (
    <ToolbarLink
      className={(state) => cn(
        itemClassName,
        'underline decoration-transparent hover:decoration-current data-disabled:hover:decoration-transparent',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Input({ className, ...props }: React.ComponentProps<typeof ToolbarInput>) {
  return (
    <ToolbarInput
      className={(state) => cn(
        'h-9 w-44 min-w-0 max-w-full rounded-lg bg-bg-weak-50 px-2.5 text-paragraph-sm text-text-strong-950 outline-none',
        'ring-1 ring-inset ring-stroke-soft-200 placeholder:text-text-sub-600 focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Group({ className, ...props }: React.ComponentProps<typeof ToolbarGroup>) {
  return (
    <ToolbarGroup
      className={(state) => cn(
        'inline-flex items-center gap-1.5 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Separator({ className, ...props }: React.ComponentProps<typeof ToolbarSeparator>) {
  return (
    <ToolbarSeparator
      className={(state) => cn(
        'shrink-0 bg-stroke-soft-200',
        'data-[orientation=vertical]:h-6 data-[orientation=vertical]:w-px',
        'data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

export { Root, Button, Link, Input, Group, Separator };
export { createToolbarController } from '@ui-sdk/react/toolbar';
