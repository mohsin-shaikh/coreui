'use client';

import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIcon,
  ListboxItemIndicator,
  ListboxSeparator,
  type ListboxProps,
} from '@ui-sdk/react/listbox';
import type { ListData } from '@ui-sdk/react/listbox';

import { cn } from '@coreui/utils/cn';

function Root<T = string, Multiple extends boolean | undefined = false>(props: ListboxProps<T, Multiple>) {
  // Keep props intact to preserve the SDK's conditional single/multiple types.
  const { className } = props;
  return (
    <Listbox<T, Multiple>
      {...props}
      className={(state) => cn(
        'flex max-h-64 w-full flex-col gap-0.5 overflow-auto rounded-xl bg-bg-white-0 p-2 ring-1 ring-inset ring-stroke-soft-200 outline-none',
        'data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap',
        'focus-visible:ring-2 focus-visible:ring-primary-base data-disabled:bg-bg-weak-50',
        'aria-invalid:ring-error-base',
        typeof className === 'function' ? className(state) : className,
      )}
    />
  );
}

function Item<T = string>({ className, ...props }: React.ComponentProps<typeof ListboxItem<T>>) {
  return (
    <ListboxItem<T>
      className={(state) => cn(
        'group/listbox-item relative flex min-h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg p-2 text-paragraph-sm text-text-strong-950 outline-none',
        'transition-colors duration-150 hover:bg-bg-weak-50 data-highlighted:bg-bg-weak-50',
        'data-selected:bg-primary-alpha-10 data-selected:text-primary-base data-selected:data-highlighted:bg-primary-alpha-10',
        'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-base',
        'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent',
        'data-disabled:data-selected:bg-bg-weak-50 data-disabled:data-selected:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Indicator({ className, children, ...props }: React.ComponentProps<typeof ListboxItemIndicator>) {
  return (
    <ListboxItemIndicator
      className={(state) => cn(
        'ms-auto inline-flex size-5 shrink-0 items-center justify-center text-primary-base',
        'opacity-0 data-selected:opacity-100 group-data-disabled/listbox-item:text-text-disabled-300',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children ?? <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
    </ListboxItemIndicator>
  );
}

function Icon({ className, ...props }: React.ComponentProps<typeof ListboxItemIcon>) {
  return (
    <ListboxItemIcon
      className={(state) => cn(
        'pointer-events-none inline-flex size-5 shrink-0 items-center justify-center [&_svg]:size-full data-mirror:rtl:-scale-x-100',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Group({ className, ...props }: React.ComponentProps<typeof ListboxGroup>) {
  return (
    <ListboxGroup
      className={(state) => cn(
        'flex flex-col gap-0.5',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function GroupLabel({ className, ...props }: React.ComponentProps<typeof ListboxGroupLabel>) {
  return (
    <ListboxGroupLabel
      className={(state) => cn(
        'px-2 py-1.5 text-label-sm text-text-sub-600',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Separator({ className, ...props }: React.ComponentProps<typeof ListboxSeparator>) {
  return (
    <ListboxSeparator
      className={(state) => cn(
        '-mx-2 my-1 h-px shrink-0 bg-stroke-soft-200',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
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
    const { value, label, disabled } = entry;
    return (
      <Item key={typeof value === 'object' ? index : String(value)} value={value} label={label} disabled={disabled}>
        {label}
      </Item>
    );
  });
}

export { Root, Item, Items, Indicator, Icon, Group, GroupLabel, Separator };
export { createListboxController } from '@ui-sdk/react/listbox';
