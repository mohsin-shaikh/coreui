'use client';

import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar,
  ScrollAreaScrollToEnd,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from '@ui-sdk/react/scroll-area';

import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof ScrollArea>) {
  return (
    <ScrollArea
      className={(state) => cn(
        'relative overflow-hidden rounded-xl',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Viewport({ className, ...props }: React.ComponentProps<typeof ScrollAreaViewport>) {
  return (
    <ScrollAreaViewport
      className={(state) => cn(
        'size-full rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-base',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Content({ className, ...props }: React.ComponentProps<typeof ScrollAreaContent>) {
  return (
    <ScrollAreaContent
      className={(state) => cn(
        'min-w-full',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Scrollbar({ className, ...props }: React.ComponentProps<typeof ScrollAreaScrollbar>) {
  return (
    <ScrollAreaScrollbar
      className={(state) => cn(
        'select-none p-0.5 opacity-0 transition-opacity duration-150 data-visible:opacity-100 motion-reduce:transition-none',
        'data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:h-2.5',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Thumb({ className, ...props }: React.ComponentProps<typeof ScrollAreaThumb>) {
  return (
    <ScrollAreaThumb
      className={(state) => cn(
        'size-full rounded-full bg-stroke-sub-300 transition-colors hover:bg-stroke-strong-950 data-dragging:bg-stroke-strong-950 motion-reduce:transition-none',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Corner({ className, ...props }: React.ComponentProps<typeof ScrollAreaCorner>) {
  return (
    <ScrollAreaCorner
      className={(state) => cn(
        'bg-bg-weak-50',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function ScrollToEnd({ className, children = 'Scroll to end', ...props }: React.ComponentProps<typeof ScrollAreaScrollToEnd>) {
  return (
    <ScrollAreaScrollToEnd
      className={(state) => cn(
        'absolute bottom-3 end-4 inline-flex h-8 items-center justify-center rounded-lg bg-bg-white-0 px-3 text-label-sm text-text-sub-600 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200 outline-none',
        'invisible opacity-0 transition-opacity data-visible:visible data-visible:opacity-100 motion-reduce:transition-none',
        'hover:bg-bg-weak-50 hover:text-text-strong-950 focus-visible:ring-2 focus-visible:ring-primary-base',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {children}
    </ScrollAreaScrollToEnd>
  );
}

export { Root, Viewport, Content, Scrollbar, Thumb, Corner, ScrollToEnd };
export { createScrollAreaController } from '@ui-sdk/react/scroll-area';
