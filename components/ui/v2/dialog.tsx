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
} from '@ui-sdk/react/dialog';

import { cn } from '@/utils/cn';

function Root(props: React.ComponentProps<typeof Dialog>) {
  return <Dialog {...props} />;
}

function Trigger({
  className,
  ...props
}: React.ComponentProps<typeof DialogTrigger>) {
  return (
    <DialogTrigger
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

function Close({
  className,
  ...props
}: React.ComponentProps<typeof DialogClose>) {
  return (
    <DialogClose
      className={(state) => cn(
        'inline-flex h-9 items-center justify-center rounded-lg bg-bg-white-0 px-3 text-label-sm text-text-strong-950 shadow-regular-xs outline-none',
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

export { Root, Trigger, Backdrop, Content, Title, Description, Close, Shortcut };
export { createDialogController } from '@ui-sdk/react/dialog';
