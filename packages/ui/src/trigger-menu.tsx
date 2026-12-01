'use client';

import { Children, isValidElement } from 'react';
import {
  TriggerMenu, TriggerMenuInput, TriggerMenuContent, TriggerMenuList, TriggerMenuItem,
  TriggerMenuItemIcon, TriggerMenuGroup, TriggerMenuGroupLabel, TriggerMenuSeparator,
  TriggerMenuEmpty, TriggerMenuStatus, TriggerMenuHint, type TriggerMenuProps,
} from '@ui-sdk/react/trigger-menu';
import { cn } from '@coreui/utils/cn';

function Root<T = string>({ children, ...props }: TriggerMenuProps<T>) {
  let hasContent = false;
  const parts = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    if (child.type === TriggerMenuContent) hasContent = true;
    if (child.type !== Content) return child;
    hasContent = true;
    // The SDK detects its Content among direct children before choosing its default popup.
    return Content(child.props as React.ComponentProps<typeof Content>);
  });
  return <TriggerMenu<T> {...props}>{parts}{!hasContent && Content({})}</TriggerMenu>;
}

function Input({ className, ...props }: React.ComponentProps<typeof TriggerMenuInput>) {
  return <TriggerMenuInput className={(state) => cn(
    'min-h-28 w-full min-w-0 resize-y rounded-10 bg-bg-white-0 px-3 py-2.5 text-paragraph-sm text-text-strong-950 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200 outline-none placeholder:text-text-sub-600',
    'focus-visible:shadow-button-important-focus focus-visible:ring-stroke-strong-950 aria-invalid:ring-error-base disabled:cursor-not-allowed disabled:bg-bg-weak-50 disabled:text-text-disabled-300 read-only:bg-bg-weak-50',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Content({ className, children, sideOffset = 8, collisionPadding = 8, ...props }: React.ComponentProps<typeof TriggerMenuContent>) {
  return <TriggerMenuContent sideOffset={sideOffset} collisionPadding={collisionPadding} className={(state) => cn(
    'z-50 w-64 max-w-[min(calc(100vw-2rem),var(--available-width,100vw))] max-h-[min(20rem,var(--available-height,20rem))] origin-(--transform-origin) overflow-y-auto overscroll-contain rounded-2xl bg-bg-white-0 p-2 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200 outline-none',
    'transition duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none',
    typeof className === 'function' ? className(state) : className,
  )} {...props}>{children ?? <><Empty /><List /></>}</TriggerMenuContent>;
}

function List({ className, ...props }: React.ComponentProps<typeof TriggerMenuList>) {
  return <TriggerMenuList className={(state) => cn(
    'outline-none [&_[data-slot=trigger-menu-item]:not([class])]:flex [&_[data-slot=trigger-menu-item]:not([class])]:min-h-9 [&_[data-slot=trigger-menu-item]:not([class])]:cursor-pointer [&_[data-slot=trigger-menu-item]:not([class])]:items-center [&_[data-slot=trigger-menu-item]:not([class])]:gap-2 [&_[data-slot=trigger-menu-item]:not([class])]:rounded-lg [&_[data-slot=trigger-menu-item]:not([class])]:p-2 [&_[data-slot=trigger-menu-item]:not([class])]:text-paragraph-sm [&_[data-slot=trigger-menu-item]:not([class])]:text-text-strong-950 [&_[data-slot=trigger-menu-item]:not([class])]:outline-none',
    '[&_[data-slot=trigger-menu-item]:not([class])[data-highlighted]]:bg-bg-weak-50 [&_[data-slot=trigger-menu-item]:not([class])[data-highlighted]]:ring-2 [&_[data-slot=trigger-menu-item]:not([class])[data-highlighted]]:ring-inset [&_[data-slot=trigger-menu-item]:not([class])[data-highlighted]]:ring-primary-base [&_[data-slot=trigger-menu-item]:not([class])[data-disabled]]:cursor-not-allowed [&_[data-slot=trigger-menu-item]:not([class])[data-disabled]]:text-text-disabled-300',
    '[&_[data-slot=trigger-menu-group-label]:not([class])]:px-2 [&_[data-slot=trigger-menu-group-label]:not([class])]:py-1.5 [&_[data-slot=trigger-menu-group-label]:not([class])]:text-label-xs [&_[data-slot=trigger-menu-group-label]:not([class])]:text-text-sub-600 [&_[data-slot=trigger-menu-separator]:not([class])]:my-1 [&_[data-slot=trigger-menu-separator]:not([class])]:h-px [&_[data-slot=trigger-menu-separator]:not([class])]:bg-stroke-soft-200',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Item<T = string>({ className, ...props }: React.ComponentProps<typeof TriggerMenuItem<T>>) {
  return <TriggerMenuItem<T> className={(state) => cn('flex min-h-9 cursor-pointer items-center gap-2 rounded-lg p-2 text-paragraph-sm text-text-strong-950 outline-none data-highlighted:bg-bg-weak-50 data-highlighted:ring-2 data-highlighted:ring-inset data-highlighted:ring-primary-base data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function ItemIcon({ className, ...props }: React.ComponentProps<typeof TriggerMenuItemIcon>) {
  return <TriggerMenuItemIcon className={(state) => cn('inline-flex size-5 shrink-0 items-center justify-center text-text-sub-600 [&>svg]:size-full rtl:data-mirror:-scale-x-100', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Group({ className, ...props }: React.ComponentProps<typeof TriggerMenuGroup>) {
  return <TriggerMenuGroup className={(state) => cn('py-1 first:pt-0 last:pb-0', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function GroupLabel({ className, ...props }: React.ComponentProps<typeof TriggerMenuGroupLabel>) {
  return <TriggerMenuGroupLabel className={(state) => cn('px-2 py-1.5 text-label-xs text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Separator({ className, ...props }: React.ComponentProps<typeof TriggerMenuSeparator>) {
  return <TriggerMenuSeparator className={(state) => cn('my-1 h-px bg-stroke-soft-200', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Empty({ className, children, ...props }: React.ComponentProps<typeof TriggerMenuEmpty>) {
  return <TriggerMenuEmpty className={(state) => cn('text-paragraph-sm text-text-sub-600 data-empty:p-2 data-loading:p-2', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? ((state) => state.loading ? 'Loading suggestions…' : state.empty ? 'No suggestions found.' : null)}</TriggerMenuEmpty>;
}

function Status({ className, ...props }: React.ComponentProps<typeof TriggerMenuStatus>) {
  return <TriggerMenuStatus className={(state) => cn('sr-only', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Hint({ className, ...props }: React.ComponentProps<typeof TriggerMenuHint>) {
  return <TriggerMenuHint className={(state) => cn('pointer-events-none whitespace-pre text-paragraph-sm text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

export { Root, Input, Content, List, Item, ItemIcon, Group, GroupLabel, Separator, Empty, Status, Hint };
export { TriggerMenuItems as Items, createTriggerMenuController, textFieldAdapter } from '@ui-sdk/react/trigger-menu';
export type { TriggerMenuProps, TriggerDefinition, TriggerMenuData, TriggerMenuDataItem, TriggerMenuDataGroup, TriggerMenuController, TriggerMenuSelectDetails, TriggerArgument, TriggerItemsLoader, TextEditorAdapter } from '@ui-sdk/react/trigger-menu';
