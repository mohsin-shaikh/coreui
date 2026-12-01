'use client';

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@ui-sdk/react/accordion';

import { cn } from '@coreui/utils/cn';

function Root({
  className,
  ...props
}: React.ComponentProps<typeof Accordion>) {
  return (
    <Accordion className={(state) => cn('flex w-full flex-col gap-6', typeof className === 'function' ? className(state) : className)} {...props} />
  );
}

function Item({
  className,
  ...props
}: React.ComponentProps<typeof AccordionItem>) {
  return (
    <AccordionItem
      className={(state) => cn(
        'group/accordion rounded-10 bg-bg-white-0 p-3.5 ring-1 ring-inset ring-stroke-soft-200',
        'transition duration-200 ease-out',
        'hover:bg-bg-weak-50 hover:ring-transparent',
        'has-[:focus-visible]:bg-bg-weak-50 has-[:focus-visible]:ring-transparent',
        'data-open:bg-bg-weak-50 data-open:ring-transparent',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Header(props: React.ComponentProps<typeof AccordionHeader>) {
  return <AccordionHeader {...props} />;
}

function Trigger({
  className,
  ...props
}: React.ComponentProps<typeof AccordionTrigger>) {
  return (
    <AccordionTrigger
      className={(state) => cn(
        'grid w-[calc(100%+1.75rem)] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 text-start text-label-sm text-text-strong-950 outline-none',
        '-m-3.5 p-3.5',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

function Icon({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn('size-5 text-text-sub-600 [&_svg]:size-5', className)}
      {...props}
    />
  );
}

function Arrow({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn('size-5 text-text-sub-600', className)}
      aria-hidden
      {...props}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="size-5 group-data-open/accordion:hidden"
      >
        <path
          d="M10 4.5v11M4.5 10h11"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="hidden size-5 group-data-open/accordion:block"
      >
        <path
          d="M4.5 10h11"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function Panel({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPanel>) {
  return (
    <AccordionPanel
      className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0"
      {...props}
    >
      {(state) => (
        <div className={cn('pt-1.5 text-paragraph-sm text-text-sub-600', typeof className === 'function' ? className(state) : className)}>
          {typeof children === 'function' ? children(state) : children}
        </div>
      )}
    </AccordionPanel>
  );
}

export { Root, Item, Header, Trigger, Icon, Arrow, Panel };
export { createAccordionController } from '@ui-sdk/react/accordion';
