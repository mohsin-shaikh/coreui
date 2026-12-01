'use client';

import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
  DrawerShortcut,
  DrawerHandle,
} from '@ui-sdk/react/drawer';

import { cn } from '@/utils/cn';

function Root(props: React.ComponentProps<typeof Drawer>) {
  return <Drawer {...props} />;
}

function Trigger({
  className,
  ...props
}: React.ComponentProps<typeof DrawerTrigger>) {
  return (
    <DrawerTrigger
      className={(state) => cn(
        'inline-flex h-10 items-center justify-center rounded-10 bg-bg-white-0 px-3.5 text-label-sm text-text-strong-950 shadow-regular-xs outline-none',
        'ring-1 ring-inset ring-stroke-soft-200',
        'transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Backdrop({
  className,
  ...props
}: React.ComponentProps<typeof DrawerBackdrop>) {
  return (
    <DrawerBackdrop
      className={(state) => cn(
        'fixed inset-0 z-50 bg-overlay backdrop-blur-[10px]',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Content({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DrawerContent>) {
  return (
    <DrawerContent
      className={(state) => cn(
        'flex h-full w-full max-w-100 flex-col bg-bg-white-0 outline-none',
        'border-stroke-soft-200',
        'data-[side=left]:border-r data-[side=right]:border-l',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children}
    </DrawerContent>
  );
}

function Title({
  className,
  ...props
}: React.ComponentProps<typeof DrawerTitle>) {
  return (
    <DrawerTitle
      className={(state) => cn('flex-1 text-label-lg text-text-strong-950', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Description({
  className,
  ...props
}: React.ComponentProps<typeof DrawerDescription>) {
  return (
    <DrawerDescription
      className={(state) => cn(
        'text-paragraph-sm text-text-sub-600',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Close({
  className,
  ...props
}: React.ComponentProps<typeof DrawerClose>) {
  return (
    <DrawerClose
      className={(state) => cn(
        'inline-flex h-10 items-center justify-center rounded-10 bg-bg-white-0 px-3.5 text-label-sm text-text-strong-950 shadow-regular-xs outline-none',
        'ring-1 ring-inset ring-stroke-soft-200',
        'transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'focus-visible:ring-2 focus-visible:ring-primary-base',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}


/** Shows the trigger's `shortcut` keys. Put it inside `Trigger`. */
function Shortcut({ className, ...props }: React.ComponentProps<typeof DrawerShortcut>) {
  return (
    <DrawerShortcut
      className={(state) => cn(
        'ms-2 inline-flex h-5 shrink-0 items-center gap-0.5 whitespace-nowrap rounded bg-bg-white-0 px-1.5 text-subheading-xs text-text-soft-400 ring-1 ring-inset ring-stroke-soft-200',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}


/**
 * A grab bar that resizes a sheet with `snapPoints`: press it for the next
 * point, or use the arrow keys, Home, and End. Give it an `aria-label`.
 */
function Handle({ className, ...props }: React.ComponentProps<typeof DrawerHandle>) {
  return (
    <DrawerHandle
      className={(state) => cn(
        'mx-auto flex h-6 w-16 shrink-0 cursor-grab items-center justify-center rounded-full outline-none active:cursor-grabbing',
        'before:h-1 before:w-10 before:rounded-full before:bg-stroke-soft-200 before:transition-colors hover:before:bg-stroke-sub-300',
        'focus-visible:ring-2 focus-visible:ring-primary-base',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

export { Root, Trigger, Backdrop, Content, Handle, Title, Description, Close, Shortcut };
export { DrawerOutlet as Outlet, createDrawerController, sheetPhysics } from '@ui-sdk/react/drawer';
