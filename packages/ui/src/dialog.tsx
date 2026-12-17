'use client';

import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  DialogShortcut,
  DialogViewport,
} from '@ui-sdk/react/dialog';

import { buttonVariants, type ButtonVariantProps } from './button';
import { cn } from '@coreui/utils/cn';

function Root(props: React.ComponentProps<typeof Dialog>) {
  return <Dialog {...props} />;
}

/** Opens the dialog. Takes Button's `variant`, `mode`, and `size`. */
function Trigger({
  className,
  variant = 'neutral',
  mode = 'stroke',
  size = 'medium',
  ...props
}: React.ComponentProps<typeof DialogTrigger> & ButtonVariantProps) {
  return (
    <DialogTrigger
      className={(state) => cn(buttonVariants({ variant, mode, size }), typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Backdrop({
  className,
  ...props
}: React.ComponentProps<typeof DialogBackdrop>) {
  return (
    <DialogBackdrop
      className={(state) => cn(
        'fixed inset-0 z-50 bg-overlay backdrop-blur-[10px]',
        'transition duration-200 ease-out',
        'data-starting-style:opacity-0 data-ending-style:opacity-0',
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
}: React.ComponentProps<typeof DialogContent>) {
  return (
    <DialogContent
      className={(state) => cn(
        'fixed top-1/2 left-1/2 z-50 w-[min(440px,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2',
        'data-viewport:data-[presentation=dialog]:static data-viewport:data-[presentation=dialog]:inset-auto data-viewport:data-[presentation=dialog]:mx-auto data-viewport:data-[presentation=dialog]:translate-none',
        'rounded-20 bg-bg-white-0 shadow-regular-md outline-none',
        'transition duration-200 ease-out',
        'data-starting-style:scale-95 data-starting-style:opacity-0',
        'data-ending-style:scale-95 data-ending-style:opacity-0',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children}
    </DialogContent>
  );
}

function Viewport({ className, ...props }: React.ComponentProps<typeof DialogViewport>) {
  return (
    <DialogViewport
      className={(state) => cn(
        'data-[presentation=dialog]:fixed data-[presentation=dialog]:inset-0 data-[presentation=dialog]:z-50 data-[presentation=dialog]:overflow-y-auto data-[presentation=dialog]:overscroll-contain data-[presentation=dialog]:p-4',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Title({
  className,
  ...props
}: React.ComponentProps<typeof DialogTitle>) {
  return (
    <DialogTitle
      className={(state) => cn('text-label-md text-text-strong-950', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Description({
  className,
  ...props
}: React.ComponentProps<typeof DialogDescription>) {
  return (
    <DialogDescription
      className={(state) => cn('text-paragraph-sm text-text-sub-600', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

/** Closes the dialog. With a `value`, reports it as the answer. Takes Button's `variant`, `mode`, and `size`. */
function Close({
  className,
  variant = 'neutral',
  mode = 'stroke',
  size = 'small',
  ...props
}: React.ComponentProps<typeof DialogClose> & ButtonVariantProps) {
  return (
    <DialogClose
      className={(state) => cn(buttonVariants({ variant, mode, size }), typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}


/** Shows the trigger's `shortcut` keys. Put it inside `Trigger`. */
function Shortcut({ className, ...props }: React.ComponentProps<typeof DialogShortcut>) {
  return (
    <DialogShortcut
      className={(state) => cn(
        'ms-2 inline-flex h-5 shrink-0 items-center gap-0.5 whitespace-nowrap rounded bg-bg-white-0 px-1.5 text-subheading-xs text-text-soft-400 ring-1 ring-inset ring-stroke-soft-200',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

export { Root, Trigger, Backdrop, Viewport, Content, Title, Description, Close, Shortcut };
export { createDialogController } from '@ui-sdk/react/dialog';
