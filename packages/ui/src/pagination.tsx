'use client';

import {
  Pagination,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from '@ui-sdk/react/pagination';

import { createContext, useContext } from 'react';

import { cn } from '@coreui/utils/cn';
import { tv, type VariantProps } from '@coreui/utils/v2/tv';

const step = [
  'inline-flex h-8 min-w-8 items-center justify-center gap-1 px-2 text-label-sm text-text-sub-600 whitespace-nowrap outline-none',
  'transition-colors duration-200 ease-out hover:bg-bg-weak-50',
  'focus-visible:ring-2 focus-visible:ring-primary-base',
  'aria-disabled:cursor-not-allowed aria-disabled:text-text-disabled-300 aria-disabled:hover:bg-transparent motion-reduce:transition-none',
];

const paginationVariants = tv({
  slots: {
    list: 'flex flex-wrap items-center justify-center',
    link: [...step, 'px-1.5 data-current:bg-bg-weak-50 data-current:text-text-strong-950'],
    nav: step,
    ellipsis: 'flex h-8 min-w-8 items-center justify-center text-label-sm text-text-sub-600',
  },
  // The three layouts from v1.
  variants: {
    variant: {
      basic: {
        list: 'gap-2',
        link: 'rounded-lg ring-1 ring-inset ring-stroke-soft-200 hover:ring-transparent data-current:ring-stroke-strong-950 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
        nav: 'rounded-lg focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
      },
      rounded: {
        list: 'gap-2',
        link: 'rounded-full ring-1 ring-inset ring-stroke-soft-200 hover:ring-transparent data-current:ring-stroke-strong-950 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
        nav: 'rounded-full focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
      },
      group: {
        // The group clips its children, so focus rings sit inside.
        list: 'w-fit flex-nowrap divide-x divide-stroke-soft-200 overflow-hidden rounded-lg border border-stroke-soft-200',
        link: 'min-w-10 focus-visible:ring-inset',
        nav: 'min-w-10 focus-visible:ring-inset',
        ellipsis: 'min-w-10',
      },
    },
  },
  defaultVariants: {
    variant: 'basic',
  },
});

type PaginationVariantProps = VariantProps<typeof paginationVariants>;

/** Carries the pagination's `variant` from `Root` to its parts. */
const VariantContext = createContext<PaginationVariantProps['variant']>(undefined);

function useSlots() {
  return paginationVariants({ variant: useContext(VariantContext) });
}

function Root({
  className,
  variant,
  'aria-label': label = 'Pagination',
  ...props
}: React.ComponentProps<typeof Pagination> & PaginationVariantProps) {
  return (
    <VariantContext.Provider value={variant}>
      <Pagination
        aria-label={label}
        className={(state) =>
          cn('w-full', typeof className === 'function' ? className(state) : className)
        }
        {...props}
      />
    </VariantContext.Provider>
  );
}

function List({
  className,
  ...props
}: React.ComponentProps<typeof PaginationList>) {
  const { list } = useSlots();
  return (
    <PaginationList
      className={(state) => cn(list(), typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

const Item = PaginationItem;

function Link({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  const { link } = useSlots();
  return (
    <PaginationLink
      className={(state) => cn(link(), typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Previous({
  className,
  children = 'Previous',
  ...props
}: React.ComponentProps<typeof PaginationPrevious>) {
  const { nav } = useSlots();
  return (
    <PaginationPrevious
      className={(state) => cn(nav(), typeof className === 'function' ? className(state) : className)}
      {...props}
    >
      {children}
    </PaginationPrevious>
  );
}

function Next({
  className,
  children = 'Next',
  ...props
}: React.ComponentProps<typeof PaginationNext>) {
  const { nav } = useSlots();
  return (
    <PaginationNext
      className={(state) => cn(nav(), typeof className === 'function' ? className(state) : className)}
      {...props}
    >
      {children}
    </PaginationNext>
  );
}

function First({
  className,
  children = 'First',
  ...props
}: React.ComponentProps<typeof PaginationFirst>) {
  const { nav } = useSlots();
  return (
    <PaginationFirst
      className={(state) => cn(nav(), typeof className === 'function' ? className(state) : className)}
      {...props}
    >
      {children}
    </PaginationFirst>
  );
}

function Last({
  className,
  children = 'Last',
  ...props
}: React.ComponentProps<typeof PaginationLast>) {
  const { nav } = useSlots();
  return (
    <PaginationLast
      className={(state) => cn(nav(), typeof className === 'function' ? className(state) : className)}
      {...props}
    >
      {children}
    </PaginationLast>
  );
}

function Ellipsis({
  className,
  ...props
}: React.ComponentProps<typeof PaginationEllipsis>) {
  const { ellipsis } = useSlots();
  return (
    <PaginationEllipsis
      className={(state) => cn(ellipsis(), typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

export { Root, List, Item, Link, Previous, Next, First, Last, Ellipsis, paginationVariants, type PaginationVariantProps };
export { createPaginationController, paginationRange } from '@ui-sdk/react/pagination';
