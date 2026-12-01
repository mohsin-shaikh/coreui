'use client';

import { Rating, RatingItem } from '@ui-sdk/react/rating';

import { cn } from '@coreui/utils/cn';

function StarLine(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M15.4117 18.125L10.0033 15.0526L4.59491 18.125L5.80407 11.9602L1.25 7.69476L7.40096 6.95498L9.99671 1.25L12.5925 6.95498L18.75 7.69476L14.2025 11.9602L15.4117 18.125ZM10.0033 13.5264L13.5651 15.5458L12.7699 11.487L15.7665 8.67447L11.7119 8.18794L10.0033 4.42906L8.29469 8.18794L4.24005 8.67447L7.23667 11.487L6.44151 15.5458L10.0033 13.5264Z"
        fill="currentColor"
      />
    </svg>
  );
}

function StarFill(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M18.75 7.69221L12.5925 6.95272L9.99671 1.25L7.40096 6.95272L1.25 7.69221L5.7975 11.9626L4.59491 18.125L9.99671 15.0538L15.4051 18.125L14.2025 11.9626L18.75 7.69221Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Star() {
  return (
    <span aria-hidden="true" className="pointer-events-none relative block size-5">
      <StarLine className="absolute inset-0 size-full text-stroke-sub-300" />
      <StarFill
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
export { createRatingController } from '@ui-sdk/react/rating';
