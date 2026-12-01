'use client';

import {
  Tabs as TabsRoot,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabIcon,
} from '@ui-sdk/react/tabs';

import { cn } from '@coreui/utils/cn';

function Root({
  className,
  ...props
}: React.ComponentProps<typeof TabsRoot>) {
  return <TabsRoot className={(state) => cn('w-full', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function List({
  className,
  ...props
}: React.ComponentProps<typeof TabsList>) {
  return (
    <TabsList
      className={(state) => cn(
        'no-scrollbar relative flex h-12 items-center gap-6 overflow-x-auto overflow-y-hidden whitespace-nowrap border-y border-stroke-soft-200',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Tab({
  className,
  ...props
}: React.ComponentProps<typeof TabsTab>) {
  return (
    <TabsTab
      className={(state) => cn(
        'group/tab flex h-12 items-center justify-center gap-1.5 py-3.5 text-label-sm text-text-sub-600 outline-none transition duration-200 ease-out',
        'focus-visible:ring-2 focus-visible:ring-primary-base',
        'data-selected:text-text-strong-950 data-disabled:cursor-not-allowed data-disabled:opacity-40',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Icon({
  className,
  ...props
}: React.ComponentProps<typeof TabsTabIcon>) {
  return (
    <TabsTabIcon
      className={(state) => cn(
        'inline-flex size-5 text-text-sub-600 transition duration-200 ease-out [&>svg]:size-5 group-data-selected/tab:text-primary-base',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Indicator({
  className,
  ...props
}: React.ComponentProps<typeof TabsIndicator>) {
  return (
    <TabsIndicator
      className={(state) => cn(
        'pointer-events-none absolute bottom-0 left-[var(--active-tab-left)] h-0.5 w-[var(--active-tab-width)] bg-primary-base',
        'transition-[left,width] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]',
        'data-[activation-direction=none]:transition-none invisible data-visible:visible',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Panel({
  className,
  ...props
}: React.ComponentProps<typeof TabsPanel>) {
  return (
    <TabsPanel
      className={(state) => cn('pt-4 text-paragraph-sm text-text-strong-950', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

export { Root, List, Tab, Icon, Indicator, Panel };
export { createTabsController } from '@ui-sdk/react/tabs';
