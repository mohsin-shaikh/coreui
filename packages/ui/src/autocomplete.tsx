'use client';

import {
  Autocomplete,
  AutocompleteLabel,
  AutocompleteInput,
  AutocompleteTrigger,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteList,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteSeparator,
  AutocompleteItemIcon,
  AutocompleteStatus,
  AutocompleteArrow,
} from '@ui-sdk/react/autocomplete';
import type { ListData } from '@ui-sdk/react/autocomplete';

import { cn } from '@coreui/utils/cn';

function Root(props: React.ComponentProps<typeof Autocomplete>) {
  return <Autocomplete {...props} />;
}

function InputGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={cn(
      'relative flex h-10 w-full min-w-0 items-center rounded-10 bg-bg-white-0 shadow-regular-xs',
      'transition duration-200 ease-out before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:ring-1 before:ring-inset before:ring-stroke-soft-200',
      'hover:bg-bg-weak-50 hover:shadow-none has-[input:focus-visible]:bg-bg-white-0 has-[input:focus-visible]:shadow-button-important-focus has-[input:focus-visible]:before:ring-stroke-strong-950',
      'has-[[aria-invalid=true]]:before:ring-error-base has-[[aria-invalid=true]]:focus-within:before:ring-error-base',
      'has-[input:disabled]:bg-bg-weak-50 has-[input:disabled]:shadow-none has-[input:disabled]:before:ring-transparent',
      className,
    )} {...props} />
  );
}

function Label({ className, ...props }: React.ComponentProps<typeof AutocompleteLabel>) {
  return (
    <AutocompleteLabel
      className={(state) => cn(
        'inline-flex items-center gap-1 text-label-sm text-text-strong-950 data-disabled:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Input({ className, ...props }: React.ComponentProps<typeof AutocompleteInput>) {
  return (
    <AutocompleteInput
      className={(state) => cn(
        'h-full w-full min-w-0 bg-transparent px-3 text-paragraph-sm text-text-strong-950 outline-none',
        'placeholder:text-text-sub-600 disabled:text-text-disabled-300 disabled:placeholder:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Trigger({ className, children, ...props }: React.ComponentProps<typeof AutocompleteTrigger>) {
  return (
    <AutocompleteTrigger
      aria-label="Show suggestions"
      className={(state) => cn(
        'group/autocomplete-trigger me-1 inline-flex size-8 shrink-0 items-center justify-center rounded-md text-text-sub-600 outline-none',
        'hover:bg-bg-soft-200 hover:text-text-strong-950 focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children ?? <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="transition-transform group-data-open/autocomplete-trigger:rotate-180 motion-reduce:transition-none"><path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
    </AutocompleteTrigger>
  );
}

function Clear({ className, children, ...props }: React.ComponentProps<typeof AutocompleteClear>) {
  return (
    <AutocompleteClear
      aria-label="Clear value"
      className={(state) => cn(
        'me-1 inline-flex size-8 shrink-0 items-center justify-center rounded-md text-text-sub-600 outline-none',
        'hover:bg-bg-soft-200 hover:text-text-strong-950 focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children ?? <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>}
    </AutocompleteClear>
  );
}

function List({ className, ...props }: React.ComponentProps<typeof AutocompleteList>) {
  return (
    <AutocompleteList
      className={(state) => cn(
        'outline-none',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Item({ className, ...props }: React.ComponentProps<typeof AutocompleteItem>) {
  return (
    <AutocompleteItem
      className={(state) => cn(
        'flex min-h-9 cursor-pointer items-center gap-2 rounded-lg p-2 text-paragraph-sm text-text-strong-950 outline-none',
        'data-highlighted:bg-bg-weak-50 data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300',
        'group-data-[modality=keyboard]/autocomplete-content:data-highlighted:ring-2 group-data-[modality=keyboard]/autocomplete-content:data-highlighted:ring-inset group-data-[modality=keyboard]/autocomplete-content:data-highlighted:ring-primary-base',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function ItemText({ className, ...props }: React.ComponentProps<typeof AutocompleteItemText>) {
  return (
    <AutocompleteItemText
      className={(state) => cn(
        'min-w-0 flex-1 [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-text-strong-950',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Empty({ className, children, ...props }: React.ComponentProps<typeof AutocompleteEmpty>) {
  return (
    <AutocompleteEmpty
      className={(state) => cn(
        'p-2 text-paragraph-sm text-text-sub-600',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children ?? 'No results found.'}
    </AutocompleteEmpty>
  );
}

function Content({ className, sideOffset = 8, collisionPadding = 8, ...props }: React.ComponentProps<typeof AutocompleteContent>) {
  return (
    <AutocompleteContent sideOffset={sideOffset} collisionPadding={collisionPadding}
      className={(state) => cn(
        'group/autocomplete-content z-50 w-(--anchor-width) max-h-[min(15rem,var(--available-height,15rem))] origin-(--transform-origin) overflow-auto rounded-2xl bg-bg-white-0 p-2 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200 outline-none',
        'transition duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Group({ className, ...props }: React.ComponentProps<typeof AutocompleteGroup>) {
  return (
    <AutocompleteGroup
      className={(state) => cn('flex flex-col', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function GroupLabel({ className, ...props }: React.ComponentProps<typeof AutocompleteGroupLabel>) {
  return (
    <AutocompleteGroupLabel
      className={(state) => cn('px-2 py-1.5 text-label-xs text-text-sub-600', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Separator({ className, ...props }: React.ComponentProps<typeof AutocompleteSeparator>) {
  return (
    <AutocompleteSeparator
      className={(state) => cn('-mx-2 my-1 h-px shrink-0 bg-stroke-soft-200', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function ItemIcon({ className, ...props }: React.ComponentProps<typeof AutocompleteItemIcon>) {
  return (
    <AutocompleteItemIcon
      className={(state) => cn(
        'inline-flex size-5 shrink-0 items-center justify-center text-text-sub-600 [&_svg]:size-5 data-mirror:rtl:-scale-x-100',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Status({ className, children, ...props }: React.ComponentProps<typeof AutocompleteStatus>) {
  return (
    <AutocompleteStatus
      className={(state) => cn('px-2 py-1.5 text-paragraph-xs text-text-soft-400 empty:p-0', typeof className === 'function' ? className(state) : className)}
      {...props}
    >
      {(state) => {
        if (children !== undefined) return typeof children === 'function' ? children(state) : children;
        if (state.loading) return 'Searching…';
        return state.count ? `${state.count} ${state.count === 1 ? 'result' : 'results'}` : '';
      }}
    </AutocompleteStatus>
  );
}


/** Renders `ListData` with the styled parts above, like UI SDK's own `Items`. */
function Items({ items }: { items: ListData }) {
  return items.map((entry, index) => {
    if (typeof entry === 'string') {
      return (
        <Item key={entry} value={entry}>
          {entry}
        </Item>
      );
    }
    if ('type' in entry && entry.type === 'separator') return <Separator key={`separator-${index}`} />;
    if ('type' in entry && entry.type === 'group') {
      return (
        <Group key={`group-${entry.label ?? index}`}>
          {entry.label ? <GroupLabel>{entry.label}</GroupLabel> : null}
          <Items items={entry.items} />
        </Group>
      );
    }
    const { value, label, disabled, keywords } = entry;
    return (
      <Item key={typeof value === 'object' ? index : String(value)} value={value} label={label} disabled={disabled} keywords={keywords}>
        {label}
      </Item>
    );
  });
}

/** An arrow on the popup edge that points at the trigger. Put it inside `Content`. */
function Arrow({ className, ...props }: React.ComponentProps<typeof AutocompleteArrow>) {
  return (
    <AutocompleteArrow
      className={(state) => cn('size-[11px] border border-stroke-soft-200 bg-bg-white-0 rounded-bl-[3px] [clip-path:polygon(0_100%,0_0,100%_100%)]', 'data-[side=top]:-bottom-[4.5px] data-[side=top]:-rotate-45 data-[side=bottom]:-top-[4.5px] data-[side=bottom]:rotate-135', 'data-[side=left]:-right-[4.5px] data-[side=left]:-rotate-135 data-[side=right]:-left-[4.5px] data-[side=right]:rotate-45', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

export { Root, Label, InputGroup, Input, Trigger, Clear, Content, List, Item, Items, ItemText, Empty, Group, GroupLabel, Separator, ItemIcon, Status, Arrow };
export { createAutocompleteController } from '@ui-sdk/react/autocomplete';
