'use client';

import { NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuLinkIcon, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport } from '@ui-sdk/react/navigation-menu';
import { RiArrowDownSLine } from '@remixicon/react';
import { cn } from '@coreui/utils/cn';

function Root<T extends string = string>({ className, ...props }: React.ComponentProps<typeof NavigationMenu<T>>) {
  return <NavigationMenu<T> className={(state) => cn('relative inline-flex max-w-full flex-col text-text-strong-950', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function List({ className, ...props }: React.ComponentProps<typeof NavigationMenuList>) {
  return <NavigationMenuList className={(state) => cn('relative flex flex-wrap items-center gap-1 rounded-10 bg-bg-white-0 p-1 ring-1 ring-inset ring-stroke-soft-200 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Item({ className, ...props }: React.ComponentProps<typeof NavigationMenuItem>) {
  return <NavigationMenuItem className={(state) => cn('min-w-0', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Trigger({ className, children, ...props }: React.ComponentProps<typeof NavigationMenuTrigger>) {
  return <NavigationMenuTrigger className={(state) => cn('group/navigation-trigger inline-flex min-h-9 items-center justify-center gap-1 rounded-lg px-3 text-label-sm outline-none hover:bg-bg-weak-50 data-open:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-primary-base data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300', typeof className === 'function' ? className(state) : className)} {...props}>{(state) => <>{typeof children === 'function' ? children(state) : children}<RiArrowDownSLine aria-hidden="true" className="size-4 shrink-0 transition-transform duration-150 group-data-open/navigation-trigger:rotate-180 motion-reduce:transition-none" /></>}</NavigationMenuTrigger>;
}

function Content({ className, sideOffset = 8, collisionPadding = 8, ...props }: React.ComponentProps<typeof NavigationMenuContent>) {
  return <NavigationMenuContent sideOffset={sideOffset} collisionPadding={collisionPadding} className={(state) => cn(
    'z-50 w-80 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-16 bg-bg-white-0 p-4 text-text-strong-950 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200 outline-none max-h-[var(--available-height,var(--panel-height))]',
    '[[data-slot=navigation-menu-viewport]_&]:absolute [[data-slot=navigation-menu-viewport]_&]:start-0 [[data-slot=navigation-menu-viewport]_&]:top-0 [[data-slot=navigation-menu-viewport]_&]:rounded-none [[data-slot=navigation-menu-viewport]_&]:shadow-none [[data-slot=navigation-menu-viewport]_&]:ring-0',
    'transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Link({ className, ...props }: React.ComponentProps<typeof NavigationMenuLink>) {
  return <NavigationMenuLink className={(state) => cn('flex min-h-9 flex-col gap-1 rounded-lg px-3 py-2 text-paragraph-sm text-text-strong-950 outline-none hover:bg-bg-weak-50 data-current:bg-primary-alpha-10 data-current:text-primary-base focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-base', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function LinkIcon({ className, ...props }: React.ComponentProps<typeof NavigationMenuLinkIcon>) {
  return <NavigationMenuLinkIcon className={(state) => cn('inline-flex size-5 shrink-0 items-center justify-center', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Viewport({ className, sideOffset = 8, collisionPadding = 8, ...props }: React.ComponentProps<typeof NavigationMenuViewport>) {
  return <NavigationMenuViewport sideOffset={sideOffset} collisionPadding={collisionPadding} className={(state) => cn('z-50 h-(--viewport-height) w-(--viewport-width) max-w-[calc(100vw-2rem)] origin-(--transform-origin) overflow-hidden rounded-16 bg-bg-white-0 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200 outline-none [--panel-height:var(--available-height)] transition-[width,height,left,top,opacity] duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Indicator({ className, ...props }: React.ComponentProps<typeof NavigationMenuIndicator>) {
  return <NavigationMenuIndicator className={(state) => cn('pointer-events-none absolute bottom-(--active-item-bottom) left-(--active-item-left) h-0.5 w-(--active-item-width) rounded-full bg-primary-base opacity-0 data-visible:opacity-100 transition-[left,width,opacity] duration-150 motion-reduce:transition-none data-[orientation=vertical]:top-(--active-item-top) data-[orientation=vertical]:h-(--active-item-height) data-[orientation=vertical]:w-0.5', typeof className === 'function' ? className(state) : className)} {...props} />;
}

export { Root, List, Item, Trigger, Content, Link, LinkIcon, Viewport, Indicator };
export { createNavigationMenuController } from '@ui-sdk/react/navigation-menu';
export type { NavigationMenuController, NavigationMenuOrientation, NavigationMenuMotion } from '@ui-sdk/react/navigation-menu';
