'use client';

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogShortcut,
} from '@ui-sdk/react/alert-dialog';

import { buttonVariants, type ButtonVariantProps } from '@/components/ui/v2/button';
import { cn } from '@/utils/cn';

function Root(props: React.ComponentProps<typeof AlertDialog>) {
  return <AlertDialog {...props} />;
}

/** Opens the alert dialog. Takes Button's `variant`, `mode`, and `size`. */
function Trigger({
  className,
  variant = 'neutral',
  mode = 'stroke',
  size = 'medium',
  ...props
}: React.ComponentProps<typeof AlertDialogTrigger> & ButtonVariantProps) {
  return (
    <AlertDialogTrigger
      className={(state) => cn(buttonVariants({ variant, mode, size }), typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Backdrop({ className, ...props }: React.ComponentProps<typeof AlertDialogBackdrop>) {
  return (
    <AlertDialogBackdrop
      className={(state) => cn(
        'fixed inset-0 z-50 bg-overlay backdrop-blur-[10px]',
        'transition duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Content<Payload = unknown>({ className, ...props }: React.ComponentProps<typeof AlertDialogContent<Payload>>) {
  return (
    <AlertDialogContent<Payload>
      className={(state) => cn(
        'fixed top-1/2 left-1/2 z-50 w-[min(440px,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2',
        'max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-20 bg-bg-white-0 shadow-regular-md outline-none',
        'transition duration-200 ease-out motion-reduce:transition-none',
        'data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Title({ className, ...props }: React.ComponentProps<typeof AlertDialogTitle>) {
  return (
    <AlertDialogTitle
      className={(state) => cn(
        'text-label-md text-text-strong-950',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Description({ className, ...props }: React.ComponentProps<typeof AlertDialogDescription>) {
  return (
    <AlertDialogDescription
      className={(state) => cn(
        'text-paragraph-sm text-text-sub-600',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}


/** Closes the alert dialog. With a `value`, reports it as the answer. Takes Button's `variant`, `mode`, and `size`. */
function Close({
  className,
  variant = 'neutral',
  mode = 'stroke',
  size = 'small',
  ...props
}: React.ComponentProps<typeof AlertDialogClose> & ButtonVariantProps) {
  return (
    <AlertDialogClose
      className={(state) => cn(buttonVariants({ variant, mode, size }), typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

/** Shows the trigger's `shortcut` keys. Put it inside `Trigger`. */
function Shortcut({ className, ...props }: React.ComponentProps<typeof AlertDialogShortcut>) {
  return (
    <AlertDialogShortcut
      className={(state) => cn(
        'ms-2 inline-flex h-5 shrink-0 items-center gap-0.5 whitespace-nowrap rounded bg-bg-white-0 px-1.5 text-subheading-xs text-text-soft-400 ring-1 ring-inset ring-stroke-soft-200',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

export { Root, Trigger, Backdrop, Content, Title, Description, Close, Shortcut };
export { createAlertDialogController, createConfirm } from '@ui-sdk/react/alert-dialog';
