'use client';

import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
  TooltipShortcut,
} from '@ui-sdk/react/tooltip';

import { cn } from '@coreui/utils/cn';
import { tv, type VariantProps } from '@coreui/utils/v2/tv';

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

const tooltipVariants = tv({
  slots: {
    content: [
      'z-50 shadow-tooltip',
      'origin-(--transform-origin)',
      'transition duration-150 ease-out',
      'data-starting-style:scale-95 data-starting-style:opacity-0',
      'data-ending-style:scale-95 data-ending-style:opacity-0',
      'data-instant:transition-none',
      'motion-reduce:data-starting-style:scale-100 motion-reduce:data-ending-style:scale-100',
    ],
    // A bordered triangle, sized by --arrow, that points at the trigger.
    arrow: [
      'size-(--arrow) border [clip-path:polygon(0_100%,0_0,100%_100%)]',
      'data-[side=top]:-bottom-[calc(var(--arrow)/2-1px)] data-[side=top]:-rotate-45',
      'data-[side=bottom]:-top-[calc(var(--arrow)/2-1px)] data-[side=bottom]:rotate-135',
      'data-[side=left]:-right-[calc(var(--arrow)/2-1px)] data-[side=left]:-rotate-135',
      'data-[side=right]:-left-[calc(var(--arrow)/2-1px)] data-[side=right]:rotate-45',
    ],
  },
  variants: {
    size: {
      xsmall: { content: 'rounded px-1.5 py-0.5 text-paragraph-xs', arrow: 'rounded-bl-sm' },
      small: { content: 'rounded-md px-2.5 py-1 text-paragraph-sm', arrow: 'rounded-bl-[3px]' },
      medium: { content: 'rounded-xl p-3 text-label-sm', arrow: 'rounded-bl-sm' },
    },
    variant: {
      dark: { content: 'bg-bg-strong-950 text-text-white-0', arrow: 'border-stroke-strong-950 bg-bg-strong-950' },
      light: { content: 'bg-bg-white-0 text-text-strong-950 ring-1 ring-stroke-soft-200', arrow: 'border-stroke-soft-200 bg-bg-white-0' },
    },
  },
  // Arrow sizes from v1.
  compoundVariants: [
    { size: 'xsmall', variant: 'dark', class: { arrow: '[--arrow:--spacing(1.5)]' } },
    { size: 'xsmall', variant: 'light', class: { arrow: '[--arrow:--spacing(2)]' } },
    { size: ['small', 'medium'], variant: 'dark', class: { arrow: '[--arrow:--spacing(2)]' } },
    { size: ['small', 'medium'], variant: 'light', class: { arrow: '[--arrow:--spacing(2.5)]' } },
  ],
  defaultVariants: {
    size: 'small',
    variant: 'dark',
  },
});

type TooltipVariantProps = VariantProps<typeof tooltipVariants>;

function Content({
  className,
  children,
  size,
  variant,
  ...props
}: React.ComponentProps<typeof TooltipContent> & TooltipVariantProps) {
  const { content, arrow } = tooltipVariants({ size, variant });

  return (
    <TooltipContent
      className={(state) => cn(content(), typeof className === 'function' ? className(state) : className)}
      {...props}
    >
      {(state) => (
        <>
          {typeof children === 'function' ? children(state) : children}
          <TooltipArrow className={cn(arrow())} />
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

export { Root, Trigger, Content, Shortcut, tooltipVariants, type TooltipVariantProps };
export { createTooltipController } from '@ui-sdk/react/tooltip';
