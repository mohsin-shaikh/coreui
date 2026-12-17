'use client';

import { Menubar } from '@ui-sdk/react/menubar';
import {
  MenuTrigger,
  MenuContent,
  MenuItem,
  MenuCheckboxItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuItemIndicator,
  MenuSubTrigger,
  MenuSubContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItemIcon,
  MenuSeparator,
  MenuShortcut,
  MenuArrow,
} from '@ui-sdk/react/menu';
import { MenuSub, type MenuData } from '@ui-sdk/react/menu';

import { cn } from '@coreui/utils/cn';

const itemClasses = cn(
  'relative flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-paragraph-sm text-text-strong-950 outline-none',
  'data-highlighted:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-base',
  'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-pending:cursor-wait data-pending:opacity-60',
);
const contentClasses = cn(
  'z-50 min-w-48 max-w-[calc(100vw-2rem)] max-h-[min(20rem,var(--available-height,20rem))] origin-(--transform-origin) overflow-y-auto rounded-2xl bg-bg-white-0 p-2 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200 outline-none',
  'transition duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none',
);

function Root({ className, ...props }: React.ComponentProps<typeof Menubar>) {
  return <Menubar className={(state) => cn(
    'inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-10 bg-bg-white-0 p-1 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200',
    'data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Trigger({ className, ...props }: React.ComponentProps<typeof MenuTrigger>) {
  return <MenuTrigger className={(state) => cn(
    'inline-flex h-8 items-center justify-center rounded-md px-3 text-label-sm text-text-strong-950 outline-none',
    'hover:bg-bg-weak-50 data-open:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-base',
    'aria-disabled:cursor-not-allowed aria-disabled:text-text-disabled-300 aria-disabled:hover:bg-transparent',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Content<Payload = unknown>({ className, sideOffset = 8, collisionPadding = 8, ...props }: React.ComponentProps<typeof MenuContent<Payload>>) {
  return <MenuContent<Payload> sideOffset={sideOffset} collisionPadding={collisionPadding} className={(state) => cn(contentClasses, typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Item({ className, ...props }: React.ComponentProps<typeof MenuItem>) {
  return <MenuItem className={(state) => cn(itemClasses, 'data-destructive:text-error-base [&_[data-slot=menu-shortcut]]:ms-auto [&_[data-slot=menu-shortcut]]:text-label-xs [&_[data-slot=menu-shortcut]]:text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function CheckboxItem({ className, ...props }: React.ComponentProps<typeof MenuCheckboxItem>) {
  return <MenuCheckboxItem className={(state) => cn(itemClasses, 'ps-8', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function RadioGroup<T extends string = string>({ className, ...props }: React.ComponentProps<typeof MenuRadioGroup<T>>) {
  return <MenuRadioGroup<T> className={(state) => cn('outline-none', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function RadioItem({ className, ...props }: React.ComponentProps<typeof MenuRadioItem>) {
  return <MenuRadioItem className={(state) => cn(itemClasses, 'ps-8', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function ItemIndicator({ className, children, ...props }: React.ComponentProps<typeof MenuItemIndicator>) {
  return <MenuItemIndicator className={(state) => cn('absolute start-2 inline-flex size-4 items-center justify-center text-primary-base', typeof className === 'function' ? className(state) : className)} {...props}>
    {children ?? <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3.5 3.5L15 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
  </MenuItemIndicator>;
}

function SubTrigger({ className, children, ...props }: React.ComponentProps<typeof MenuSubTrigger>) {
  return <MenuSubTrigger className={(state) => cn(itemClasses, 'data-open:bg-bg-weak-50', typeof className === 'function' ? className(state) : className)} {...props}>
    {(state) => <>{typeof children === 'function' ? children(state) : children}<svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="ms-auto shrink-0 rtl:rotate-180"><path d="m7.5 5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></>}
  </MenuSubTrigger>;
}

function SubContent<Payload = unknown>({ className, sideOffset = 4, collisionPadding = 8, ...props }: React.ComponentProps<typeof MenuSubContent<Payload>>) {
  return <MenuSubContent<Payload> sideOffset={sideOffset} collisionPadding={collisionPadding} className={(state) => cn(contentClasses, typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Group({ className, ...props }: React.ComponentProps<typeof MenuGroup>) {
  return <MenuGroup className={(state) => cn('flex flex-col', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function ItemIcon({ className, ...props }: React.ComponentProps<typeof MenuItemIcon>) {
  return <MenuItemIcon className={(state) => cn('inline-flex size-5 shrink-0 items-center justify-center text-text-sub-600 [&_svg]:size-5 in-data-disabled:text-text-disabled-300 data-mirror:rtl:-scale-x-100', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function GroupLabel({ className, ...props }: React.ComponentProps<typeof MenuGroupLabel>) {
  return <MenuGroupLabel className={(state) => cn('px-2 py-1.5 text-label-xs text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Separator({ className, ...props }: React.ComponentProps<typeof MenuSeparator>) {
  return <MenuSeparator className={(state) => cn('my-1 h-px bg-stroke-soft-200', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Shortcut({ className, ...props }: React.ComponentProps<typeof MenuShortcut>) {
  return <MenuShortcut className={(state) => cn('ms-auto shrink-0 text-label-xs text-text-sub-600 empty:hidden', typeof className === 'function' ? className(state) : className)} {...props} />;
}


/** Renders `MenuData` with the styled parts above, like UI SDK's own `MenuItems`. */
function Items({ items }: { items: MenuData }) {
  return items.map((entry, index) => {
    const item = typeof entry === 'string' ? { value: entry, label: entry } : entry;
    if (!('type' in item) || item.type === undefined || item.type === 'item') {
      return (
        <Item
          key={String(item.value)}
          value={item.value}
          disabled={item.disabled}
          shortcut={'shortcut' in item ? item.shortcut : undefined}
          closeOnSelect={'closeOnSelect' in item ? item.closeOnSelect : undefined}
          destructive={'destructive' in item ? item.destructive : undefined}
        >
          {item.label}
        </Item>
      );
    }
    switch (item.type) {
      case 'separator':
        return <Separator key={`separator-${index}`} />;
      case 'group':
        return (
          <Group key={`group-${index}`}>
            {item.label ? <GroupLabel>{item.label}</GroupLabel> : null}
            <Items items={item.items} />
          </Group>
        );
      case 'checkbox':
        return (
          <CheckboxItem
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            checked={item.checked}
            defaultChecked={item.defaultChecked}
            closeOnSelect={item.closeOnSelect}
          >
            <ItemIndicator />
            {item.label}
          </CheckboxItem>
        );
      case 'radio-group':
        return (
          <RadioGroup key={item.name} name={item.name} value={item.value} defaultValue={item.defaultValue}>
            {item.label ? <GroupLabel>{item.label}</GroupLabel> : null}
            {item.items.map((radio) => (
              <RadioItem key={radio.value} value={radio.value} disabled={radio.disabled}>
              <ItemIndicator />
                {radio.label}
              </RadioItem>
            ))}
          </RadioGroup>
        );
      case 'submenu':
        return (
          <MenuSub key={`submenu-${index}`}>
            <SubTrigger disabled={item.disabled}>{item.label}</SubTrigger>
            <SubContent>
              <Items items={item.items} />
            </SubContent>
          </MenuSub>
        );
    }
  });
}

function Arrow({ className, ...props }: React.ComponentProps<typeof MenuArrow>) {
  return <MenuArrow className={(state) => cn(
    'size-[11px] border border-stroke-soft-200 bg-bg-white-0 rounded-bl-[3px] [clip-path:polygon(0_100%,0_0,100%_100%)]',
    'data-[side=top]:-bottom-[4.5px] data-[side=top]:-rotate-45 data-[side=bottom]:-top-[4.5px] data-[side=bottom]:rotate-135',
    'data-[side=left]:-right-[4.5px] data-[side=left]:-rotate-135 data-[side=right]:-left-[4.5px] data-[side=right]:rotate-45',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

export { Root, Trigger, Content, Item, Items, CheckboxItem, RadioGroup, RadioItem, ItemIndicator, ItemIcon, SubTrigger, SubContent, Group, GroupLabel, Separator, Shortcut, Arrow };
export { Menu, MenuSub as Sub, createMenuController } from '@ui-sdk/react/menu';
export { createMenubarController } from '@ui-sdk/react/menubar';
