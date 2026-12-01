'use client';

import { Switch as SwitchRoot, SwitchThumb } from '@ui-sdk/react/switch';

import { cn } from '@coreui/utils/cn';

function Root({
  className,
  ...props
}: React.ComponentProps<typeof SwitchRoot>) {
  return (
    <SwitchRoot
      className={(state) => cn(
        'inline-flex h-4 w-7 shrink-0 items-center rounded-full bg-bg-soft-200 p-0.5 outline-none',
        'transition duration-200 ease-out',
        'hover:bg-bg-sub-300',
        'focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0',
        'data-checked:bg-primary-base data-checked:hover:bg-primary-darker',
        'data-disabled:bg-bg-white-0 data-disabled:ring-1 data-disabled:ring-inset data-disabled:ring-stroke-soft-200 data-disabled:hover:bg-bg-white-0',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      <SwitchThumb
        className={cn(
          'pointer-events-none block size-3 rounded-full bg-static-white shadow-switch-thumb',
          'transition-transform duration-200 ease-out',
          'data-checked:translate-x-3 rtl:data-checked:-translate-x-3',
          'data-disabled:bg-bg-soft-200 data-disabled:shadow-none',
        )}
      />
    </SwitchRoot>
  );
}

export { Root };
export { createSwitchController } from '@ui-sdk/react/switch';
