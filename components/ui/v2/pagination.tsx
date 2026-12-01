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

import { cn } from '@/utils/cn';

const stepClassName = cn(
  'inline-flex h-8 min-w-8 items-center justify-center gap-1 rounded-lg px-2 text-label-sm text-text-sub-600 whitespace-nowrap outline-none',
  'transition-colors duration-200 ease-out hover:bg-bg-weak-50',
  'focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
  'aria-disabled:cursor-not-allowed aria-disabled:text-text-disabled-300 aria-disabled:hover:bg-transparent motion-reduce:transition-none',
);

function Root({
  className,
  'aria-label': label = 'Pagination',
  ...props
}: React.ComponentProps<typeof Pagination>) {
  return (
    <Pagination
      aria-label={label}
      className={(state) =>
        cn('w-full', typeof className === 'function' ? className(state) : className)
      }
      {...props}
    />
  );
}

function List({
  className,
  ...props
}: React.ComponentProps<typeof PaginationList>) {
  return (
    <PaginationList
      className={(state) =>
        cn(
          'flex flex-wrap items-center justify-center gap-2',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

const Item = PaginationItem;

function Link({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      className={(state) =>
        cn(
          stepClassName,
          'px-1.5 ring-1 ring-inset ring-stroke-soft-200 hover:ring-transparent',
          'data-current:bg-bg-weak-50 data-current:text-text-strong-950 data-current:ring-stroke-strong-950',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Previous({
  className,
  children = 'Previous',
  ...props
}: React.ComponentProps<typeof PaginationPrevious>) {
  return (
    <PaginationPrevious
      className={(state) =>
        cn(stepClassName, typeof className === 'function' ? className(state) : className)
      }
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
  return (
    <PaginationNext
      className={(state) =>
        cn(stepClassName, typeof className === 'function' ? className(state) : className)
      }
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
  return (
    <PaginationFirst
      className={(state) =>
        cn(stepClassName, typeof className === 'function' ? className(state) : className)
      }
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
  return (
    <PaginationLast
      className={(state) =>
        cn(stepClassName, typeof className === 'function' ? className(state) : className)
      }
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
  return (
    <PaginationEllipsis
      className={(state) =>
        cn(
          'flex h-8 min-w-8 items-center justify-center text-label-sm text-text-sub-600',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export { Root, List, Item, Link, Previous, Next, First, Last, Ellipsis };
export { createPaginationController, paginationRange } from '@ui-sdk/react/pagination';
