'use client';

import {
  Command,
  CommandInput,
  CommandList,
  CommandItem,
  CommandItemText,
  CommandItemIcon,
  CommandShortcut,
  CommandGroup,
  CommandGroupLabel,
  CommandSeparator,
  CommandEmpty,
  CommandStatus,
} from '@ui-sdk/react/command';

import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof Command>) {
  return <Command className={(state) => cn(
    'flex w-full min-w-0 flex-col overflow-hidden rounded-2xl bg-bg-white-0 text-text-strong-950 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function InputGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn(
    'flex min-h-12 min-w-0 items-center gap-2 border-b border-stroke-soft-200 px-3',
    'has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-inset has-[input:focus-visible]:ring-primary-base',
    className,
  )} {...props} />;
}

function Input({ className, ...props }: React.ComponentProps<typeof CommandInput>) {
  return <CommandInput className={(state) => cn(
    'h-12 w-full min-w-0 flex-1 bg-transparent text-paragraph-sm text-text-strong-950 outline-none placeholder:text-text-sub-600 disabled:text-text-disabled-300',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function List({ className, ...props }: React.ComponentProps<typeof CommandList>) {
  return <CommandList className={(state) => cn(
    'group/command-list max-h-72 min-h-0 overflow-y-auto overscroll-contain p-2 outline-none',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Item({ className, ...props }: React.ComponentProps<typeof CommandItem>) {
  return <CommandItem className={(state) => cn(
    'relative flex min-h-10 cursor-pointer items-center gap-2 rounded-10 px-3 py-2 text-paragraph-sm text-text-strong-950 outline-none',
    'data-highlighted:bg-bg-weak-50 data-highlighted:ring-2 data-highlighted:ring-inset data-highlighted:ring-primary-base',
    'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-pending:cursor-wait data-pending:opacity-60',
    'group-data-has-icons/command-list:not-data-has-icon:ps-10',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function ItemText({ className, ...props }: React.ComponentProps<typeof CommandItemText>) {
  return <CommandItemText className={(state) => cn(
    'min-w-0 flex-1 [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-text-strong-950',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function ItemIcon({ className, ...props }: React.ComponentProps<typeof CommandItemIcon>) {
  return <CommandItemIcon className={(state) => cn(
    'inline-flex size-5 shrink-0 items-center justify-center text-text-sub-600 [&>svg]:size-full rtl:data-mirror:-scale-x-100',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Shortcut({ className, ...props }: React.ComponentProps<typeof CommandShortcut>) {
  return <CommandShortcut className={(state) => cn(
    'ms-auto shrink-0 rounded bg-bg-weak-50 px-1.5 py-0.5 text-label-xs text-text-sub-600 empty:hidden',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Group({ className, ...props }: React.ComponentProps<typeof CommandGroup>) {
  return <CommandGroup className={(state) => cn('py-1', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function GroupLabel({ className, ...props }: React.ComponentProps<typeof CommandGroupLabel>) {
  return <CommandGroupLabel className={(state) => cn('px-3 py-2 text-label-xs text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Separator({ className, ...props }: React.ComponentProps<typeof CommandSeparator>) {
  return <CommandSeparator className={(state) => cn('my-1 h-px bg-stroke-soft-200', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Empty({ className, children, ...props }: React.ComponentProps<typeof CommandEmpty>) {
  return <CommandEmpty className={(state) => cn('text-center text-paragraph-sm text-text-sub-600 data-empty:px-3 data-empty:py-6', typeof className === 'function' ? className(state) : className)} {...props}>
    {children ?? 'No commands found.'}
  </CommandEmpty>;
}

function Status({ className, ...props }: React.ComponentProps<typeof CommandStatus>) {
  return <CommandStatus className={(state) => cn('text-paragraph-xs text-text-sub-600 not-empty:px-3 not-empty:py-2', typeof className === 'function' ? className(state) : className)} {...props} />;
}

export { Root, InputGroup, Input, List, Item, ItemText, ItemIcon, Shortcut, Group, GroupLabel, Separator, Empty, Status };
export { CommandPage as Page, createCommandController } from '@ui-sdk/react/command';
