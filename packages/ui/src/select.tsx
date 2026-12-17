'use client';

import { RiArrowDownSLine, RiArrowUpSLine, RiCheckLine, RiCloseLine, RiSearchLine, RiSubtractLine } from '@remixicon/react';
import {
  Select as SelectRoot,
  SelectClear,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectGroupLabel,
  SelectInput,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectSelectAll,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  type SelectProps,
  SelectArrow,
  SelectItemIcon,
  SelectScrollDownArrow,
  SelectScrollUpArrow,
  SelectStatus,
  SelectValueIcon,
} from '@ui-sdk/react/select';
import type { ListData } from '@ui-sdk/react/select';

import { cn } from '@coreui/utils/cn';

type ClassName<State> = string | ((state: State) => string | undefined) | undefined;

function resolve<State>(className: ClassName<State>, state: State) {
  return typeof className === 'function' ? className(state) : className;
}

const optionClasses = cn(
  'relative flex cursor-pointer items-center gap-2 rounded-lg p-2 pe-9 text-paragraph-sm text-text-strong-950 outline-none',
  'data-highlighted:bg-bg-weak-50',
  'data-disabled:pointer-events-none data-disabled:text-text-disabled-300',
);

// UI SDK's Select renders no element, so width and className live on this div.
function Root({
  className,
  children,
  ...props
}: SelectProps & { className?: string }) {
  return (
    <div className={cn('w-full', className)}>
      <SelectRoot {...props}>{children}</SelectRoot>
    </div>
  );
}

function Label({ className, ...props }: React.ComponentProps<typeof SelectLabel>) {
  return (
    <SelectLabel
      className={(state) => cn('mb-1.5 block text-label-sm text-text-strong-950', resolve(className, state))}
      {...props}
    />
  );
}

function Trigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectTrigger>) {
  return (
    <SelectTrigger
      className={(state) => cn(
        'group/trigger flex h-10 w-full min-w-0 items-center gap-2 rounded-10 bg-bg-white-0 ps-3 pe-2.5 text-start text-paragraph-sm text-text-strong-950 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200 outline-none',
        'transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:ring-transparent',
        'focus-visible:shadow-button-important-focus focus-visible:ring-stroke-strong-950',
        'data-disabled:pointer-events-none data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300 data-disabled:shadow-none data-disabled:ring-transparent',
        resolve(className, state),
      )}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === 'function' ? children(state) : children}
          <RiArrowDownSLine
            aria-hidden
            className="ms-auto size-5 shrink-0 text-text-sub-600 transition duration-200 ease-out group-data-open/trigger:rotate-180 group-data-placeholder/trigger:text-text-soft-400 group-data-disabled/trigger:text-text-disabled-300"
          />
        </>
      )}
    </SelectTrigger>
  );
}

function Value({ className, ...props }: React.ComponentProps<typeof SelectValue>) {
  return (
    <SelectValue
      className={(state) => cn('min-w-0 flex-1 truncate data-placeholder:text-text-sub-600', resolve(className, state))}
      {...props}
    />
  );
}

function Clear({ className, children, 'aria-label': label, ...props }: React.ComponentProps<typeof SelectClear>) {
  return (
    <SelectClear
      aria-label={label ?? (children == null ? 'Clear selection' : undefined)}
      className={(state) => cn(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-10 text-text-sub-600 outline-none',
        'transition duration-200 ease-out hover:bg-bg-weak-50 hover:text-text-strong-950',
        'focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-disabled:pointer-events-none data-disabled:text-text-disabled-300',
        resolve(className, state),
      )}
      {...props}
    >
      {children ?? <RiCloseLine aria-hidden className="size-5" />}
    </SelectClear>
  );
}

function Content({
  className,
  sideOffset = 8,
  collisionPadding = 8,
  ...props
}: React.ComponentProps<typeof SelectContent>) {
  return (
    <SelectContent
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={(state) => cn(
        'z-50 flex w-(--anchor-width) flex-col overflow-y-auto origin-(--transform-origin) rounded-2xl bg-bg-white-0 p-2 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200',
        'max-h-[min(15rem,var(--available-height,15rem))]',
        'has-[[data-slot=select-input]]:max-h-[min(20rem,var(--available-height,20rem))] has-[[data-slot=select-input]]:overflow-hidden',
        'transition duration-200 ease-out',
        'data-starting-style:scale-95 data-starting-style:opacity-0',
        'data-ending-style:scale-95 data-ending-style:opacity-0',
        resolve(className, state),
      )}
      {...props}
    />
  );
}

function Input({ className, ...props }: React.ComponentProps<typeof SelectInput>) {
  return (
    <div className="relative mb-1 flex shrink-0 items-center">
      <RiSearchLine aria-hidden className="pointer-events-none absolute start-2.5 size-5 text-text-soft-400" />
      <SelectInput
        className={(state) => cn(
          'h-9 w-full min-w-0 rounded-lg bg-bg-weak-50 ps-9 pe-2.5 text-paragraph-sm text-text-strong-950 outline-none',
          'placeholder:text-text-soft-400 focus-visible:ring-2 focus-visible:ring-primary-base',
          resolve(className, state),
        )}
        {...props}
      />
    </div>
  );
}

function List({ className, ...props }: React.ComponentProps<typeof SelectList>) {
  return (
    <SelectList
      className={(state) => cn('min-h-0 flex-1 overflow-y-auto outline-none', resolve(className, state))}
      {...props}
    />
  );
}

function Empty({ className, children, ...props }: React.ComponentProps<typeof SelectEmpty>) {
  return (
    <SelectEmpty
      className={(state) => cn('text-center text-paragraph-sm text-text-sub-600 data-empty:px-2 data-empty:py-4', resolve(className, state))}
      {...props}
    >
      {children ?? 'No results found.'}
    </SelectEmpty>
  );
}

function Item({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectItem>) {
  return (
    <SelectItem className={(state) => cn(optionClasses, resolve(className, state))} {...props}>
      {(state) => (
        <>
          <span className="min-w-0 flex-1 truncate">{typeof children === 'function' ? children(state) : children}</span>
          <SelectItemIndicator className="absolute top-1/2 end-2 -translate-y-1/2 text-text-sub-600">
            <RiCheckLine aria-hidden className="size-5" />
          </SelectItemIndicator>
        </>
      )}
    </SelectItem>
  );
}

function ItemText({ className, ...props }: React.ComponentProps<typeof SelectItemText>) {
  return (
    <SelectItemText
      className={(state) => cn('[&_mark]:bg-transparent [&_mark]:font-medium [&_mark]:text-text-strong-950', resolve(className, state))}
      {...props}
    />
  );
}

function SelectAll({
  className,
  children = 'Select all',
  ...props
}: React.ComponentProps<typeof SelectSelectAll>) {
  return (
    <SelectSelectAll className={(state) => cn(optionClasses, 'font-medium data-disabled:hidden', resolve(className, state))} {...props}>
      {(state) => (
        <>
          <span className="min-w-0 flex-1 truncate">{typeof children === 'function' ? children(state) : children}</span>
          {state.checked && <RiCheckLine aria-hidden className="absolute top-1/2 end-2 size-5 -translate-y-1/2 text-text-sub-600" />}
          {state.indeterminate && <RiSubtractLine aria-hidden className="absolute top-1/2 end-2 size-5 -translate-y-1/2 text-text-sub-600" />}
        </>
      )}
    </SelectSelectAll>
  );
}

function Group({ className, ...props }: React.ComponentProps<typeof SelectGroup>) {
  return <SelectGroup className={(state) => cn('flex flex-col', resolve(className, state))} {...props} />;
}

function GroupLabel({ className, ...props }: React.ComponentProps<typeof SelectGroupLabel>) {
  return (
    <SelectGroupLabel
      className={(state) => cn('px-2 py-1.5 text-label-xs text-text-sub-600', resolve(className, state))}
      {...props}
    />
  );
}

function Separator({ className, ...props }: React.ComponentProps<typeof SelectSeparator>) {
  return (
    <SelectSeparator
      className={(state) => cn('-mx-2 my-1 h-px shrink-0 bg-stroke-soft-200', resolve(className, state))}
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

const scrollArrowClasses = 'sticky z-10 flex h-6 shrink-0 items-center justify-center bg-bg-white-0 text-text-sub-600';

function ScrollUpArrow({ className, children, ...props }: React.ComponentProps<typeof SelectScrollUpArrow>) {
  return (
    <SelectScrollUpArrow
      className={(state) => cn(scrollArrowClasses, 'top-0', resolve(className, state))}
      {...props}
    >
      {children ?? <RiArrowUpSLine aria-hidden className="size-4" />}
    </SelectScrollUpArrow>
  );
}

function ScrollDownArrow({ className, children, ...props }: React.ComponentProps<typeof SelectScrollDownArrow>) {
  return (
    <SelectScrollDownArrow
      className={(state) => cn(scrollArrowClasses, 'bottom-0', resolve(className, state))}
      {...props}
    >
      {children ?? <RiArrowDownSLine aria-hidden className="size-4" />}
    </SelectScrollDownArrow>
  );
}

/** An arrow on the popup edge that points at the trigger. Put it inside `Content`. */
function Arrow({ className, ...props }: React.ComponentProps<typeof SelectArrow>) {
  return (
    <SelectArrow
      className={(state) => cn('size-[11px] border border-stroke-soft-200 bg-bg-white-0 rounded-bl-[3px] [clip-path:polygon(0_100%,0_0,100%_100%)]', 'data-[side=top]:-bottom-[4.5px] data-[side=top]:-rotate-45 data-[side=bottom]:-top-[4.5px] data-[side=bottom]:rotate-135', 'data-[side=left]:-right-[4.5px] data-[side=left]:-rotate-135 data-[side=right]:-left-[4.5px] data-[side=right]:rotate-45', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

/** An icon beside an option. Hidden from the option name. */
function ItemIcon({ className, ...props }: React.ComponentProps<typeof SelectItemIcon>) {
  return (
    <SelectItemIcon
      className={(state) => cn('inline-flex size-5 shrink-0 items-center justify-center text-text-sub-600 [&_svg]:size-5 data-mirror:rtl:-scale-x-100', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

/** Shows the selected option's `ItemIcon` in the trigger. */
function ValueIcon({ className, ...props }: React.ComponentProps<typeof SelectValueIcon>) {
  return (
    <SelectValueIcon
      className={(state) => cn('inline-flex size-5 shrink-0 items-center justify-center text-text-sub-600 [&_svg]:size-5 data-mirror:rtl:-scale-x-100', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

/** Loading state and result counts for async options. Announced to screen readers. */
function Status({ className, children, ...props }: React.ComponentProps<typeof SelectStatus>) {
  return (
    <SelectStatus className={(state) => cn('px-2 py-1.5 text-paragraph-xs text-text-soft-400 empty:p-0', typeof className === 'function' ? className(state) : className)} {...props}>
      {(state) => {
        if (children !== undefined) return typeof children === 'function' ? children(state) : children;
        if (state.loading) return 'Searching…';
        return state.count ? `${state.count} ${state.count === 1 ? 'result' : 'results'}` : '';
      }}
    </SelectStatus>
  );
}

export {
  Root,
  Label,
  Trigger,
  Value,
  Clear,
  Content,
  Input,
  List,
  Empty,
  Item, Items,
  ItemText,
  SelectAll,
  Group,
  GroupLabel,
  Separator,
  Arrow,
  ScrollUpArrow,
  ScrollDownArrow,
  ItemIcon,
  ValueIcon,
  Status,
};
export { createSelectController } from '@ui-sdk/react/select';
