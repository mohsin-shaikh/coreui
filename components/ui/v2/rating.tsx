'use client';

import { Rating, RatingItem } from '@ui-sdk/react/rating';

import { SVGStarFill, SVGStarLine } from '@/components/ui/svg-rating-icons';
import { cn } from '@/utils/cn';

function Star() {
  return (
    <span aria-hidden="true" className="pointer-events-none relative block size-5">
      <SVGStarLine className="absolute inset-0 size-full text-stroke-sub-300" />
      <SVGStarFill
        className="absolute inset-0 size-full text-yellow-500 [clip-path:inset(0_calc((1_-_var(--rating-fill,0))*100%)_0_0)] rtl:[clip-path:inset(0_0_0_calc((1_-_var(--rating-fill,0))*100%))]"
      />
    </span>
  );
}

function Root({
  className,
  children = <Item />,
  ...props
}: React.ComponentProps<typeof Rating>) {
  return (
    <Rating
      className={(state) =>
        cn(
          'inline-flex items-center gap-1',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
    </Rating>
  );
}

function Item({
  className,
  children = <Star />,
  ...props
}: React.ComponentProps<typeof RatingItem>) {
  return (
    <RatingItem
      className={(state) =>
        cn(
          'relative inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md',
          'transition-shadow duration-200 ease-out motion-reduce:transition-none',
          'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-base has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-bg-white-0',
          'data-disabled:cursor-not-allowed data-disabled:opacity-40 data-readonly:cursor-default',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
    </RatingItem>
  );
}

export { Root, Item };
