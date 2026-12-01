'use client';

import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
  TooltipShortcut,
} from '@ui-sdk/react/tooltip';

import { cn } from '@/utils/cn';

function Root(props: React.ComponentProps<typeof Tooltip>) {
  return <Tooltip {...props} />;
}

function Trigger({
  className,
  ...props
}: React.ComponentProps<typeof TooltipTrigger>) {
  return (
    <TooltipTrigger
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

function Content({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TooltipContent>) {
  return (
    <TooltipContent
      className={(state) => cn(
        'z-50 rounded-md bg-bg-strong-950 px-2.5 py-1 text-paragraph-sm text-text-white-0 shadow-tooltip',
        'origin-(--transform-origin)',
        'transition duration-150 ease-out',
        'data-starting-style:scale-95 data-starting-style:opacity-0',
        'data-ending-style:scale-95 data-ending-style:opacity-0',
        'data-instant:transition-none',
        'motion-reduce:data-starting-style:scale-100 motion-reduce:data-ending-style:scale-100',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === 'function' ? children(state) : children}
          <TooltipArrow
            className={cn(
              'size-2 bg-bg-strong-950',
              'data-[side=top]:-bottom-1 data-[side=top]:rotate-45',
              'data-[side=bottom]:-top-1 data-[side=bottom]:rotate-45',
              'data-[side=left]:-right-1 data-[side=left]:rotate-45',
              'data-[side=right]:-left-1 data-[side=right]:rotate-45',
            )}
          />
        </>
      )}
    </TooltipContent>
  );
}


/** Shows the tooltip's `shortcut` keys, hidden from screen readers. Put it inside `Content`. */
function Shortcut({ className, ...props }: React.ComponentProps<typeof TooltipShortcut>) {
  return (
    <TooltipShortcut
      className={(state) => cn(
        'ms-2 inline-flex shrink-0 items-center whitespace-nowrap text-label-xs opacity-70',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

export { Root, Trigger, Content, Shortcut };
export { createTooltipController } from '@ui-sdk/react/tooltip';
