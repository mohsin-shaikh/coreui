'use client';

import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  HoverCardArrow,
} from '@ui-sdk/react/hover-card';

import { cn } from '@coreui/utils/cn';

function Root(props: React.ComponentProps<typeof HoverCard>) {
  return <HoverCard {...props} />;
}

function Trigger({ className, ...props }: React.ComponentProps<typeof HoverCardTrigger>) {
  return <HoverCardTrigger className={(state) => cn(
    'inline-flex items-center gap-1 rounded text-label-sm text-primary-base underline decoration-transparent underline-offset-4 outline-none',
    'transition duration-150 hover:decoration-current data-open:decoration-current focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0 motion-reduce:transition-none',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Content<Payload = unknown>({ className, sideOffset = 10, collisionPadding = 8, ...props }: React.ComponentProps<typeof HoverCardContent<Payload>>) {
  return <HoverCardContent<Payload> sideOffset={sideOffset} collisionPadding={collisionPadding} className={(state) => cn(
    'z-50 w-80 max-w-[calc(100vw-2rem)] origin-(--transform-origin) overflow-visible rounded-2xl bg-bg-white-0 p-5 text-paragraph-sm text-text-strong-950 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200 outline-none',
    'transition duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Arrow({ className, ...props }: React.ComponentProps<typeof HoverCardArrow>) {
  return <HoverCardArrow className={(state) => cn(
    'size-[11px] rounded-bl-[3px] border border-stroke-soft-200 bg-bg-white-0 [clip-path:polygon(0_100%,0_0,100%_100%)]',
    'data-[side=top]:-bottom-[4.5px] data-[side=top]:-rotate-45 data-[side=bottom]:-top-[4.5px] data-[side=bottom]:rotate-135',
    'data-[side=left]:-right-[4.5px] data-[side=left]:rotate-45 data-[side=right]:-left-[4.5px] data-[side=right]:-rotate-135',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

export { Root, Trigger, Content, Arrow };
export { createHoverCardController } from '@ui-sdk/react/hover-card';
