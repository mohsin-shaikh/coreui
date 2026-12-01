'use client';

import { Separator } from '@ui-sdk/react/separator';

import { cn } from '@coreui/utils/cn';
import { tv, type VariantProps } from '@coreui/utils/v2/tv';

const dividerVariants = tv({
  base: [
    'm-0 shrink-0 border-0 bg-stroke-soft-200',
    'data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full',
    'data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch',
  ],
  variants: {
    variant: {
      line: '',
      // v1's `line-spacing`: a line with room above and below.
      'line-spacing': 'data-[orientation=horizontal]:my-[1.5px] data-[orientation=vertical]:mx-[1.5px]',
    },
  },
  defaultVariants: {
    variant: 'line',
  },
});

type DividerVariantProps = VariantProps<typeof dividerVariants>;

/** A line between groups of content. Screen readers hear it as a separator. */
function Root({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof Separator> & DividerVariantProps) {
  return (
    <Separator
      className={(state) => cn(dividerVariants({ variant }), typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

const dividerLabelVariants = tv({
  base: 'relative flex w-full items-center',
  // v1's divider variants that carry text.
  variants: {
    variant: {
      'line-text': [
        'gap-2.5 text-subheading-2xs text-text-soft-400',
        'before:h-px before:flex-1 before:bg-stroke-soft-200 after:h-px after:flex-1 after:bg-stroke-soft-200',
      ],
      content: 'gap-2.5 before:h-px before:flex-1 before:bg-stroke-soft-200 after:h-px after:flex-1 after:bg-stroke-soft-200',
      text: 'px-2 py-1 text-subheading-xs text-text-soft-400',
      'solid-text': 'bg-bg-weak-50 px-5 py-1.5 text-subheading-xs text-text-soft-400 uppercase',
    },
  },
  defaultVariants: {
    variant: 'line-text',
  },
});

type DividerLabelVariantProps = VariantProps<typeof dividerLabelVariants>;

/**
 * A divider that carries text or other content, like "OR" between two
 * sign-in options. The content stays readable; the lines are decorative.
 */
function Label({
  className,
  variant,
  ...props
}: React.ComponentProps<'div'> & DividerLabelVariantProps) {
  return <div className={cn(dividerLabelVariants({ variant }), className)} {...props} />;
}

export {
  Root,
  Label,
  dividerVariants,
  dividerLabelVariants,
  type DividerVariantProps,
  type DividerLabelVariantProps,
};
