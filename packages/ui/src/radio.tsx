'use client';

import {
  Radio as RadioItem,
  RadioGroup,
  RadioIndicator,
} from '@ui-sdk/react/radio';

import { cn } from '@coreui/utils/cn';

function Group({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroup>) {
  return <RadioGroup className={(state) => cn('flex flex-col gap-3', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Item({
  className,
  ...props
}: React.ComponentProps<typeof RadioItem>) {
  return (
    <RadioItem
      className={(state) => cn(
        'group/radio relative inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-bg-soft-200 outline-none',
        'transition duration-200 ease-out',
        'before:absolute before:inset-[1.5px] before:rounded-full before:bg-bg-white-0 before:shadow-regular-xs before:transition before:duration-200',
        'hover:bg-bg-sub-300',
        'focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
        'data-checked:bg-bg-white-0 data-checked:before:opacity-0 data-checked:hover:bg-bg-white-0',
        'data-disabled:bg-bg-soft-200 data-disabled:before:hidden data-disabled:hover:bg-bg-soft-200',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      <RadioIndicator
        className={cn(
          'pointer-events-none size-4 rounded-full border-4 border-primary-base',
          'transition duration-200 ease-out',
          'group-hover/radio:border-primary-darker',
          'group-data-disabled/radio:border-bg-soft-200',
        )}
      />
    </RadioItem>
  );
}

export { Group, Item };
export { createRadioGroupController } from '@ui-sdk/react/radio';
