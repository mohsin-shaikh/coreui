'use client';

import {
  Checkbox as CheckboxRoot,
  CheckboxGroup,
  CheckboxIndicator,
} from '@ui-sdk/react/checkbox';

import { cn } from '@coreui/utils/cn';

function IconCheck(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden {...props}>
      <path
        d="M1 3.5L4 6.5L9 1.5"
        strokeWidth="1.5"
        className="stroke-static-white"
      />
    </svg>
  );
}

function IconIndeterminate(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="8" height="2" viewBox="0 0 8 2" fill="none" aria-hidden {...props}>
      <path d="M0 1H8" strokeWidth="1.5" className="stroke-static-white" />
    </svg>
  );
}

function Root({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxRoot>) {
  return (
    <CheckboxRoot
      className={(state) => cn(
        'relative inline-flex size-4 shrink-0 items-center justify-center rounded bg-bg-soft-200 outline-none',
        'transition duration-200 ease-out',
        'before:absolute before:inset-[1.5px] before:rounded-[2.6px] before:bg-bg-white-0 before:shadow-regular-xs before:transition before:duration-200',
        'hover:bg-bg-sub-300',
        'focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
        'data-checked:bg-primary-base data-checked:before:opacity-0 data-checked:hover:bg-primary-darker',
        'data-indeterminate:bg-primary-base data-indeterminate:before:opacity-0 data-indeterminate:hover:bg-primary-darker',
        'data-disabled:bg-bg-soft-200 data-disabled:before:hidden data-disabled:hover:bg-bg-soft-200',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      <CheckboxIndicator className="relative flex items-center justify-center">
        <IconCheck className="in-data-indeterminate:hidden" />
        <IconIndeterminate className="hidden in-data-indeterminate:block" />
      </CheckboxIndicator>
    </CheckboxRoot>
  );
}

function Group<T extends string = string>({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxGroup<T>>) {
  return (
    <CheckboxGroup<T>
      className={(state) => cn(
        'flex flex-col gap-3',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

export { Root, Group };
export { createCheckboxController, createCheckboxGroupController } from '@ui-sdk/react/checkbox';
