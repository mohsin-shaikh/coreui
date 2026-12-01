'use client';

import {
  Combobox,
  ComboboxLabel,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxClear,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxItemText,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxSeparator,
  ComboboxItemIcon,
  ComboboxStatus,
  ComboboxSelectAll,
  ComboboxCreate,
  ComboboxItemIndicator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipRemove,
  type ComboboxProps,
} from '@ui-sdk/react/combobox';

import { cn } from '@/utils/cn';

function Root<T = string, Multiple extends boolean | undefined = false>(props: ComboboxProps<T, Multiple>) {
  return <Combobox<T, Multiple> {...props} />;
}

function InputGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={cn(
      'relative flex min-h-10 w-full min-w-0 items-center rounded-10 bg-bg-white-0 shadow-regular-xs',
      'transition duration-200 ease-out before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:ring-1 before:ring-inset before:ring-stroke-soft-200',
      'hover:bg-bg-weak-50 hover:shadow-none has-[input:focus-visible]:bg-bg-white-0 has-[input:focus-visible]:shadow-button-important-focus has-[input:focus-visible]:before:ring-stroke-strong-950',
      'has-[[aria-invalid=true]]:before:ring-error-base has-[[aria-invalid=true]]:focus-within:before:ring-error-base',
      'has-[input:disabled]:bg-bg-weak-50 has-[input:disabled]:shadow-none has-[input:disabled]:before:ring-transparent',
      className,
    )} {...props} />
  );
}

function Label({ className, ...props }: React.ComponentProps<typeof ComboboxLabel>) {
  return (
    <ComboboxLabel
      className={(state) => cn(
        'inline-flex items-center gap-1 text-label-sm text-text-strong-950 data-disabled:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Input({ className, ...props }: React.ComponentProps<typeof ComboboxInput>) {
  return (
    <ComboboxInput
      className={(state) => cn(
        'h-10 w-full min-w-0 bg-transparent px-3 text-paragraph-sm text-text-strong-950 outline-none',
        'placeholder:text-text-sub-600 disabled:text-text-disabled-300 disabled:placeholder:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Trigger({ className, children, ...props }: React.ComponentProps<typeof ComboboxTrigger>) {
  return (
    <ComboboxTrigger
      aria-label="Show options"
      className={(state) => cn(
        'group/combobox-trigger me-1 inline-flex size-8 shrink-0 items-center justify-center rounded-md text-text-sub-600 outline-none',
        'hover:bg-bg-soft-200 hover:text-text-strong-950 focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children ?? <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="transition-transform group-data-open/combobox-trigger:rotate-180 motion-reduce:transition-none"><path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
    </ComboboxTrigger>
  );
}

function Clear({ className, children, ...props }: React.ComponentProps<typeof ComboboxClear>) {
  return (
    <ComboboxClear
      aria-label="Clear selection"
      className={(state) => cn(
        'me-1 inline-flex size-8 shrink-0 items-center justify-center rounded-md text-text-sub-600 outline-none',
        'hover:bg-bg-soft-200 hover:text-text-strong-950 focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children ?? <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>}
    </ComboboxClear>
  );
}

function List({ className, ...props }: React.ComponentProps<typeof ComboboxList>) {
  return (
    <ComboboxList
      className={(state) => cn(
        'outline-none',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Item<T = string>({ className, ...props }: React.ComponentProps<typeof ComboboxItem<T>>) {
  return (
    <ComboboxItem
      className={(state) => cn(
        'flex min-h-9 cursor-pointer items-center gap-2 rounded-lg p-2 text-paragraph-sm text-text-strong-950 outline-none',
        'data-highlighted:bg-bg-weak-50 data-selected:bg-primary-alpha-10 data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300',
        'group-data-[modality=keyboard]/combobox-content:data-highlighted:ring-2 group-data-[modality=keyboard]/combobox-content:data-highlighted:ring-inset group-data-[modality=keyboard]/combobox-content:data-highlighted:ring-primary-base',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function ItemText({ className, ...props }: React.ComponentProps<typeof ComboboxItemText>) {
  return (
    <ComboboxItemText
      className={(state) => cn(
        'min-w-0 flex-1 [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-text-strong-950',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Empty({ className, children, ...props }: React.ComponentProps<typeof ComboboxEmpty>) {
  return (
    <ComboboxEmpty
      className={(state) => cn(
        'p-2 text-paragraph-sm text-text-sub-600',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children ?? 'No results found.'}
    </ComboboxEmpty>
  );
}

function Content({ className, sideOffset = 8, collisionPadding = 8, ...props }: React.ComponentProps<typeof ComboboxContent>) {
  return (
    <ComboboxContent sideOffset={sideOffset} collisionPadding={collisionPadding}
      className={(state) => cn(
        'group/combobox-content z-50 w-(--anchor-width) max-h-[min(15rem,var(--available-height,15rem))] origin-(--transform-origin) overflow-auto rounded-2xl bg-bg-white-0 p-2 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200 outline-none',
        'transition duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function ItemIndicator({ className, children, ...props }: React.ComponentProps<typeof ComboboxItemIndicator>) {
  return (
    <ComboboxItemIndicator
      className={(state) => cn('ms-auto inline-flex size-5 shrink-0 items-center justify-center text-primary-base', typeof className === 'function' ? className(state) : className)}
      {...props}
    >
      {children ?? <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.5 3.5L15 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
    </ComboboxItemIndicator>
  );
}

function Chips({ className, ...props }: React.ComponentProps<typeof ComboboxChips>) {
  return <ComboboxChips className={(state) => cn('flex min-w-0 flex-1 flex-wrap items-center gap-1.5 p-1.5', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Chip<T = string>({ className, ...props }: React.ComponentProps<typeof ComboboxChip<T>>) {
  return <ComboboxChip className={(state) => cn(
    'inline-flex max-w-full items-center gap-1 rounded-md bg-bg-weak-50 py-0.5 ps-2 pe-1 text-label-sm text-text-strong-950 outline-none ring-1 ring-inset ring-stroke-soft-200',
    'focus-visible:ring-2 focus-visible:ring-primary-base data-disabled:text-text-disabled-300',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function ChipRemove({ className, children, ...props }: React.ComponentProps<typeof ComboboxChipRemove>) {
  return <ComboboxChipRemove className={(state) => cn(
    'inline-flex size-5 shrink-0 items-center justify-center rounded text-text-sub-600 outline-none hover:bg-bg-soft-200 hover:text-text-strong-950 focus-visible:ring-2 focus-visible:ring-primary-base',
    'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent',
    typeof className === 'function' ? className(state) : className,
  )} {...props}>
    {children ?? <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>}
  </ComboboxChipRemove>;
}

function Group({ className, ...props }: React.ComponentProps<typeof ComboboxGroup>) {
  return (
    <ComboboxGroup
      className={(state) => cn('flex flex-col', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function GroupLabel({ className, ...props }: React.ComponentProps<typeof ComboboxGroupLabel>) {
  return (
    <ComboboxGroupLabel
      className={(state) => cn('px-2 py-1.5 text-label-xs text-text-sub-600', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Separator({ className, ...props }: React.ComponentProps<typeof ComboboxSeparator>) {
  return (
    <ComboboxSeparator
      className={(state) => cn('-mx-2 my-1 h-px shrink-0 bg-stroke-soft-200', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function ItemIcon({ className, ...props }: React.ComponentProps<typeof ComboboxItemIcon>) {
  return (
    <ComboboxItemIcon
      className={(state) => cn(
        'inline-flex size-5 shrink-0 items-center justify-center text-text-sub-600 [&_svg]:size-5 data-mirror:rtl:-scale-x-100',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Status({ className, children, ...props }: React.ComponentProps<typeof ComboboxStatus>) {
  return (
    <ComboboxStatus
      className={(state) => cn('px-2 py-1.5 text-paragraph-xs text-text-soft-400 empty:p-0', typeof className === 'function' ? className(state) : className)}
      {...props}
    >
      {(state) => {
        if (children !== undefined) return typeof children === 'function' ? children(state) : children;
        if (state.loading) return 'Searching…';
        return state.count ? `${state.count} ${state.count === 1 ? 'result' : 'results'}` : '';
      }}
    </ComboboxStatus>
  );
}

const checkIcon = <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.5 3.5L15 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const minusIcon = <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 10h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>;

function SelectAll({ className, children = 'Select all', ...props }: Omit<React.ComponentProps<typeof ComboboxSelectAll>, 'children'> & { children?: React.ReactNode }) {
  return (
    <ComboboxSelectAll
      className={(state) => cn(
        'flex min-h-9 cursor-pointer items-center gap-2 rounded-lg p-2 text-label-sm text-text-strong-950 outline-none',
        'data-highlighted:bg-bg-weak-50 data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300',
        'group-data-[modality=keyboard]/combobox-content:data-highlighted:ring-2 group-data-[modality=keyboard]/combobox-content:data-highlighted:ring-inset group-data-[modality=keyboard]/combobox-content:data-highlighted:ring-primary-base',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {(state) => (
        <>
          <span className="min-w-0 flex-1">{children}</span>
          <span className="ms-auto inline-flex size-5 shrink-0 items-center justify-center text-primary-base">
            {state.checked ? checkIcon : state.indeterminate ? minusIcon : null}
          </span>
        </>
      )}
    </ComboboxSelectAll>
  );
}

function Create({ className, children, ...props }: React.ComponentProps<typeof ComboboxCreate>) {
  return (
    <ComboboxCreate
      className={(state) => cn(
        'flex min-h-9 cursor-pointer items-center gap-2 rounded-lg p-2 text-paragraph-sm text-text-strong-950 outline-none',
        'data-highlighted:bg-bg-weak-50 data-pending:cursor-wait data-pending:text-text-sub-600',
        'group-data-[modality=keyboard]/combobox-content:data-highlighted:ring-2 group-data-[modality=keyboard]/combobox-content:data-highlighted:ring-inset group-data-[modality=keyboard]/combobox-content:data-highlighted:ring-primary-base',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {(state) => children !== undefined ? (typeof children === 'function' ? children(state) : children) : (
        <>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className={cn('shrink-0 text-text-sub-600', state.pending && 'animate-spin motion-reduce:animate-none')}>
            {state.pending
              ? <path d="M10 3.5a6.5 6.5 0 1 0 6.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              : <path d="M10 4.5v11M4.5 10h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
          </svg>
          <span className="flex min-w-0 flex-col">
            <span className="truncate">{state.pending ? `Creating “${state.query}”…` : `Create “${state.query}”`}</span>
            {state.error ? <span className="text-paragraph-xs text-error-base">{state.error instanceof Error ? state.error.message : String(state.error)}</span> : null}
          </span>
        </>
      )}
    </ComboboxCreate>
  );
}

export { Root, Label, InputGroup, Input, Trigger, Clear, Content, List, Item, ItemText, ItemIndicator, Empty, Chips, Chip, ChipRemove, Group, GroupLabel, Separator, ItemIcon, Status, SelectAll, Create };
export { ComboboxValue as Value, createComboboxController } from '@ui-sdk/react/combobox';
