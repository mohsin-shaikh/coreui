'use client';

import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuContextTrigger,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
  MenuArrow,
} from '@ui-sdk/react/menu';
import { MenuSub, type MenuData } from '@ui-sdk/react/menu';

import { cn } from '@coreui/utils/cn';

type ClassName<State> = string | ((state: State) => string | undefined) | undefined;

function resolve<State>(className: ClassName<State>, state: State) {
  return typeof className === 'function' ? className(state) : className;
}

const contentClasses = cn(
  'group/dropdown z-50 flex min-w-56 max-w-[calc(100vw-2rem)] max-h-[min(24rem,var(--available-height,24rem))] flex-col gap-1 overflow-y-auto rounded-2xl bg-bg-white-0 p-2 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200 outline-none',
  'origin-(--transform-origin) transition duration-150 ease-out motion-reduce:transition-none',
  'data-starting-style:scale-95 data-starting-style:opacity-0',
  'data-ending-style:scale-95 data-ending-style:opacity-0',
);

const itemClasses = cn(
  'relative flex min-h-9 cursor-pointer items-center gap-2 rounded-lg p-2 text-paragraph-sm text-text-strong-950 outline-none',
  'transition duration-200 ease-out',
  'data-highlighted:bg-bg-weak-50',
  'group-data-has-icons/dropdown:not-data-has-icon:ps-9',
  'data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300',
  'data-pending:cursor-wait data-pending:opacity-60',
  '[&_[data-slot=menu-shortcut]]:ms-auto [&_[data-slot=menu-shortcut]]:shrink-0 [&_[data-slot=menu-shortcut]]:text-label-xs [&_[data-slot=menu-shortcut]]:text-text-soft-400',
);

function Root(props: React.ComponentProps<typeof Menu>) {
  return <Menu {...props} />;
}

function Trigger({ className, ...props }: React.ComponentProps<typeof MenuTrigger>) {
  return (
    <MenuTrigger
      className={(state) => cn(
        'inline-flex h-10 items-center justify-center gap-2 rounded-10 bg-bg-white-0 px-3.5 text-label-sm text-text-strong-950 shadow-regular-xs outline-none',
        'ring-1 ring-inset ring-stroke-soft-200',
        'transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
        'data-open:bg-bg-weak-50 data-open:shadow-none',
        resolve(className, state),
      )}
      {...props}
    />
  );
}

function ContextTrigger({ className, ...props }: React.ComponentProps<typeof MenuContextTrigger>) {
  return (
    <MenuContextTrigger
      className={(state) => cn(
        'outline-none focus-visible:ring-2 focus-visible:ring-primary-base',
        resolve(className, state),
      )}
      {...props}
    />
  );
}

function Content<Payload = unknown>({
  className,
  sideOffset = 8,
  collisionPadding = 8,
  ...props
}: React.ComponentProps<typeof MenuContent<Payload>>) {
  return (
    <MenuContent<Payload>
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={(state) => cn(contentClasses, resolve(className, state))}
      {...props}
    />
  );
}

function Item({ className, ...props }: React.ComponentProps<typeof MenuItem>) {
  return (
    <MenuItem
      className={(state) => cn(itemClasses, 'data-destructive:text-error-base', resolve(className, state))}
      {...props}
    />
  );
}

function ItemIcon({ className, ...props }: React.ComponentProps<typeof MenuItemIcon>) {
  return (
    <MenuItemIcon
      className={(state) => cn(
        'inline-flex size-5 shrink-0 items-center justify-center text-text-sub-600 [&_svg]:size-5',
        'in-data-disabled:text-text-disabled-300 data-mirror:rtl:-scale-x-100',
        resolve(className, state),
      )}
      {...props}
    />
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m5 10 3.5 3.5L15 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DotIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="3.5" fill="currentColor" />
    </svg>
  );
}

function ItemIndicator({ className, children, ...props }: React.ComponentProps<typeof MenuItemIndicator>) {
  return (
    <MenuItemIndicator
      className={(state) => cn(
        'absolute start-2 inline-flex size-5 items-center justify-center text-primary-base',
        resolve(className, state),
      )}
      {...props}
    >
      {children ?? <CheckIcon />}
    </MenuItemIndicator>
  );
}

function CheckboxItem({ className, children, ...props }: React.ComponentProps<typeof MenuCheckboxItem>) {
  return (
    <MenuCheckboxItem
      className={(state) => cn(itemClasses, 'ps-9', resolve(className, state))}
      {...props}
    >
      {(state) => (
        <>
          <ItemIndicator />
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </MenuCheckboxItem>
  );
}

function RadioGroup<T extends string = string>(props: React.ComponentProps<typeof MenuRadioGroup<T>>) {
  return <MenuRadioGroup<T> {...props} />;
}

function RadioItem({ className, children, ...props }: React.ComponentProps<typeof MenuRadioItem>) {
  return (
    <MenuRadioItem
      className={(state) => cn(itemClasses, 'ps-9', resolve(className, state))}
      {...props}
    >
      {(state) => (
        <>
          <ItemIndicator><DotIcon /></ItemIndicator>
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </MenuRadioItem>
  );
}

function SubTrigger({ className, children, ...props }: React.ComponentProps<typeof MenuSubTrigger>) {
  return (
    <MenuSubTrigger
      className={(state) => cn(itemClasses, 'data-open:bg-bg-weak-50', resolve(className, state))}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === 'function' ? children(state) : children}
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="ms-auto shrink-0 text-text-sub-600 rtl:rotate-180">
            <path d="m7.5 5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </>
      )}
    </MenuSubTrigger>
  );
}

function SubContent<Payload = unknown>({
  className,
  sideOffset = 4,
  collisionPadding = 8,
  ...props
}: React.ComponentProps<typeof MenuSubContent<Payload>>) {
  return (
    <MenuSubContent<Payload>
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={(state) => cn(contentClasses, resolve(className, state))}
      {...props}
    />
  );
}

function Group({ className, ...props }: React.ComponentProps<typeof MenuGroup>) {
  return (
    <MenuGroup
      className={(state) => cn('flex flex-col gap-1', resolve(className, state))}
      {...props}
    />
  );
}

function GroupLabel({ className, ...props }: React.ComponentProps<typeof MenuGroupLabel>) {
  return (
    <MenuGroupLabel
      className={(state) => cn('px-2 py-1.5 text-label-xs text-text-sub-600', resolve(className, state))}
      {...props}
    />
  );
}

function Separator({ className, ...props }: React.ComponentProps<typeof MenuSeparator>) {
  return (
    <MenuSeparator
      className={(state) => cn('-mx-2 my-1 h-px shrink-0 bg-stroke-soft-200', resolve(className, state))}
      {...props}
    />
  );
}

function Shortcut({ className, ...props }: React.ComponentProps<typeof MenuShortcut>) {
  return (
    <MenuShortcut
      className={(state) => cn('ms-auto shrink-0 text-label-xs text-text-soft-400 empty:hidden', resolve(className, state))}
      {...props}
    />
  );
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
            {item.label}
          </CheckboxItem>
        );
      case 'radio-group':
        return (
          <RadioGroup key={item.name} name={item.name} value={item.value} defaultValue={item.defaultValue}>
            {item.label ? <GroupLabel>{item.label}</GroupLabel> : null}
            {item.items.map((radio) => (
              <RadioItem key={radio.value} value={radio.value} disabled={radio.disabled}>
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
  return (
    <MenuArrow
      className={(state) => cn(
        'size-[11px] border border-stroke-soft-200 bg-bg-white-0 rounded-bl-[3px] [clip-path:polygon(0_100%,0_0,100%_100%)]',
        'data-[side=top]:-bottom-[4.5px] data-[side=top]:-rotate-45 data-[side=bottom]:-top-[4.5px] data-[side=bottom]:rotate-135',
        'data-[side=left]:-right-[4.5px] data-[side=left]:-rotate-135 data-[side=right]:-left-[4.5px] data-[side=right]:rotate-45',
        resolve(className, state),
      )}
      {...props}
    />
  );
}

export {
  Root,
  Trigger,
  ContextTrigger,
  Content,
  Item, Items,
  ItemIcon,
  ItemIndicator,
  CheckboxItem,
  RadioGroup,
  RadioItem,
  SubTrigger,
  SubContent,
  Group,
  GroupLabel,
  Separator,
  Shortcut,
  Arrow,
};
export { MenuSub as Sub, createMenuController } from '@ui-sdk/react/menu';
