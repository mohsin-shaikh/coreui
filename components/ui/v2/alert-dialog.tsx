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

import { cn } from '@/utils/cn';
import { tv, type VariantProps } from '@/utils/v2/tv';

function Root(props: React.ComponentProps<typeof AlertDialog>) {
  return <AlertDialog {...props} />;
}

function Trigger({ className, ...props }: React.ComponentProps<typeof AlertDialogTrigger>) {
  return (
    <AlertDialogTrigger
      className={(state) => cn(
        'inline-flex h-10 items-center justify-center rounded-10 bg-bg-white-0 px-3.5 text-label-sm text-text-strong-950 shadow-regular-xs outline-none',
        'ring-1 ring-inset ring-stroke-soft-200 transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:shadow-none focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-disabled:cursor-not-allowed data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300 data-disabled:shadow-none',
        typeof className === 'function' ? className(state) : className,
      )}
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

const closeVariants = tv({
  base: [
    'inline-flex h-9 items-center justify-center rounded-lg px-3 text-label-sm outline-none',
    'shadow-regular-xs ring-1 ring-inset transition duration-200 ease-out hover:shadow-none focus-visible:ring-2',
    'data-disabled:cursor-not-allowed data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300 data-disabled:shadow-none data-disabled:hover:bg-bg-weak-50',
    'data-pending:cursor-progress',
  ],
  variants: {
    variant: {
      neutral: 'bg-bg-white-0 text-text-strong-950 ring-stroke-soft-200 hover:bg-bg-weak-50 focus-visible:ring-primary-base',
      danger: 'bg-error-base text-static-white ring-transparent hover:bg-red-700 focus-visible:shadow-button-error-focus focus-visible:ring-error-base',
    },
  },
  defaultVariants: {
    variant: 'neutral',
  },
});

type CloseVariantProps = VariantProps<typeof closeVariants>;

function Close({ className, variant, ...props }: React.ComponentProps<typeof AlertDialogClose> & CloseVariantProps) {
  return (
    <AlertDialogClose
      className={(state) => cn(closeVariants({ variant }), typeof className === 'function' ? className(state) : className)}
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
