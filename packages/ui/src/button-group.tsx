'use client';

import { createContext, useContext } from 'react';
import { Toggle, ToggleGroup, ToggleIcon } from '@ui-sdk/react/toggle';

import { cn } from '@coreui/utils/cn';
import { tv, type VariantProps } from '@coreui/utils/v2/tv';

const buttonGroupVariants = tv({
  slots: {
    root: 'flex -space-x-[1.5px]',
    item: [
      'relative flex items-center justify-center border border-stroke-soft-200 bg-bg-white-0 text-text-sub-600 whitespace-nowrap outline-none',
      'transition duration-200 ease-out',
      'hover:bg-bg-weak-50',
      'focus-visible:z-10 focus-visible:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-primary-base',
      'data-pressed:z-10 data-pressed:bg-bg-weak-50 data-pressed:text-text-strong-950',
      'data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300',
    ],
    icon: '-mx-2 shrink-0',
  },
  variants: {
    size: {
      small: {
        item: 'h-9 gap-4 px-4 text-label-sm first:rounded-s-lg last:rounded-e-lg',
        icon: 'size-5 [&_svg]:size-5',
      },
      xsmall: {
        item: 'h-8 gap-3.5 px-3.5 text-label-sm first:rounded-s-lg last:rounded-e-lg',
        icon: 'size-5 [&_svg]:size-5',
      },
      xxsmall: {
        item: 'h-6 gap-3 px-3 text-label-xs first:rounded-s-md last:rounded-e-md',
        icon: 'size-4 [&_svg]:size-4',
      },
    },
  },
  defaultVariants: {
    size: 'small',
  },
});

type ButtonGroupVariantProps = VariantProps<typeof buttonGroupVariants>;

/** Carries the group's `size` to its items and icons. */
const SizeContext = createContext<ButtonGroupVariantProps['size']>(undefined);

function Root({
  className,
  size,
  ...props
}: React.ComponentProps<typeof ToggleGroup> & ButtonGroupVariantProps) {
  const { root } = buttonGroupVariants({ size });

  return (
    <SizeContext.Provider value={size}>
      <ToggleGroup className={(state) => cn(root(), typeof className === 'function' ? className(state) : className)} {...props} />
    </SizeContext.Provider>
  );
}

function Item({
  className,
  ...props
}: React.ComponentProps<typeof Toggle>) {
  const { item } = buttonGroupVariants({ size: useContext(SizeContext) });

  return (
    <Toggle
      className={(state) => cn(item(), typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

function Icon({
  className,
  ...props
}: React.ComponentProps<typeof ToggleIcon>) {
  const { icon } = buttonGroupVariants({ size: useContext(SizeContext) });

  return (
    <ToggleIcon
      className={(state) => cn(icon(), typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

export { Root, Item, Icon, buttonGroupVariants, type ButtonGroupVariantProps };
export { createToggleController, createToggleGroupController } from '@ui-sdk/react/toggle';
