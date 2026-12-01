'use client';

import {
  Popover,
  PopoverArrow,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  PopoverShortcut,
} from '@ui-sdk/react/popover';

import { cn } from '@/utils/cn';

function Root(props: React.ComponentProps<typeof Popover>) {
  return <Popover {...props} />;
}

function Trigger({
  className,
  ...props
}: React.ComponentProps<typeof PopoverTrigger>) {
  return (
    <PopoverTrigger
      className={(state) => cn(
        'inline-flex h-10 items-center justify-center rounded-10 bg-bg-white-0 px-3.5 text-label-sm text-text-strong-950 shadow-regular-xs outline-none',
        'ring-1 ring-inset ring-stroke-soft-200',
        'transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:shadow-none',
        'focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
        'data-open:bg-bg-weak-50 data-open:shadow-none',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Content({
  className,
  children,
  sideOffset = 12,
  ...props
}: React.ComponentProps<typeof PopoverContent>) {
  return (
    <PopoverContent
      sideOffset={sideOffset}
      className={(state) => cn(
        'z-50 w-max rounded-2xl bg-bg-white-0 p-5 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200',
        'origin-(--transform-origin)',
        'transition duration-150 ease-out',
        'data-starting-style:scale-95 data-starting-style:opacity-0',
        'data-ending-style:scale-95 data-ending-style:opacity-0',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === 'function' ? children(state) : children}
          <PopoverArrow
            className={cn(
              'size-[11px] border border-stroke-soft-200 bg-bg-white-0',
              'rounded-bl-[3px] [clip-path:polygon(0_100%,0_0,100%_100%)]',
              'data-[side=top]:-bottom-[4.5px] data-[side=top]:-rotate-45',
              'data-[side=bottom]:-top-[4.5px] data-[side=bottom]:rotate-135',
              'data-[side=left]:-right-[4.5px] data-[side=left]:rotate-45',
              'data-[side=right]:-left-[4.5px] data-[side=right]:-rotate-135',
            )}
          />
        </>
      )}
    </PopoverContent>
  );
}

function Title({
  className,
  ...props
}: React.ComponentProps<typeof PopoverTitle>) {
  return (
    <PopoverTitle
      className={(state) => cn('pe-8 text-label-md text-text-strong-950', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Description({
  className,
  ...props
}: React.ComponentProps<typeof PopoverDescription>) {
  return (
    <PopoverDescription
      className={(state) => cn('mt-1 text-paragraph-sm text-text-sub-600', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Close({
  className,
  ...props
}: React.ComponentProps<typeof PopoverClose>) {
  return (
    <PopoverClose
      className={(state) => cn(
        'absolute top-4 end-4 inline-flex size-6 items-center justify-center rounded-md text-text-sub-600 outline-none',
        'transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:text-text-strong-950',
        'focus-visible:ring-2 focus-visible:ring-primary-base',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}


/** Shows the trigger's `shortcut` keys. Put it inside `Trigger`. */
function Shortcut({ className, ...props }: React.ComponentProps<typeof PopoverShortcut>) {
  return (
    <PopoverShortcut
      className={(state) => cn(
        'ms-2 inline-flex h-5 shrink-0 items-center gap-0.5 whitespace-nowrap rounded bg-bg-white-0 px-1.5 text-subheading-xs text-text-soft-400 ring-1 ring-inset ring-stroke-soft-200',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

export { Root, Trigger, Content, Title, Description, Close, Shortcut };
export { createPopoverController } from '@ui-sdk/react/popover';
