'use client';

import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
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
      className={cn(
        'inline-flex h-10 items-center justify-center rounded-10 bg-bg-white-0 px-3.5 text-label-sm text-text-strong-950 shadow-regular-xs outline-none',
        'ring-1 ring-inset ring-stroke-soft-200',
        'transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
        className,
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
      className={cn(
        'fixed inset-0 z-50 bg-overlay backdrop-blur-[10px]',
        'transition duration-200 ease-out',
        'data-starting-style:opacity-0 data-ending-style:opacity-0',
        className,
      )}
      {...props}
    />
  );
}

function Content({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof DialogContent>, 'children'> & {
  children?: React.ReactNode;
}) {
  return (
    <DialogContent
      className={cn(
        'fixed top-1/2 left-1/2 z-50 w-[min(440px,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2',
        'rounded-20 bg-bg-white-0 shadow-regular-md outline-none',
        'transition duration-200 ease-out',
        'data-starting-style:scale-95 data-starting-style:opacity-0',
        'data-ending-style:scale-95 data-ending-style:opacity-0',
        className,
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
      className={cn('text-label-md text-text-strong-950', className)}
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
      className={cn('text-paragraph-sm text-text-sub-600', className)}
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
      className={cn(
        'inline-flex h-9 items-center justify-center rounded-lg bg-bg-white-0 px-3 text-label-sm text-text-strong-950 shadow-regular-xs outline-none',
        'ring-1 ring-inset ring-stroke-soft-200',
        'transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'focus-visible:ring-2 focus-visible:ring-primary-base',
        className,
      )}
      {...props}
    />
  );
}

export { Root, Trigger, Backdrop, Content, Title, Description, Close };
