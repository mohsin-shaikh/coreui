'use client';

import NextLink from 'next/link';

import * as HoverCard from '@coreui/ui/hover-card';

export default function HoverCardDemo() {
  return <div className="flex flex-col items-start gap-4">
    <p className="text-paragraph-sm text-text-sub-600">Hover or focus a link to preview its destination.</p>
    <HoverCard.Root delay={300} closeDelay={150}>
      <HoverCard.Trigger render={<NextLink href="/docs/v2/introduction" />}>CoreUI v2</HoverCard.Trigger>
      <HoverCard.Content align="start">
        <HoverCard.Arrow />
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-10 bg-primary-alpha-10 text-label-md text-primary-base">UI</span>
          <div className="min-w-0 space-y-1">
            <p className="text-label-md text-text-strong-950">CoreUI v2</p>
            <p className="text-paragraph-sm text-text-sub-600">Components powered by UI SDK, styled with CoreUI.</p>
            <p className="pt-1 text-paragraph-xs text-text-sub-600">Open the documentation to explore the components.</p>
          </div>
        </div>
      </HoverCard.Content>
    </HoverCard.Root>
    <div className="flex flex-wrap items-center gap-2">
      <HoverCard.Root disabled delay={300} closeDelay={150}>
        <HoverCard.Trigger render={<NextLink href="/docs/v2/ui/button" />}>V2 Button</HoverCard.Trigger>
        <HoverCard.Content><p>Button component documentation.</p></HoverCard.Content>
      </HoverCard.Root>
      <span className="text-paragraph-xs text-text-sub-600">Preview disabled; the link still works.</span>
    </div>
  </div>;
}

export const code = `'use client';

import NextLink from 'next/link';

import * as HoverCard from '@coreui/ui/hover-card';

export function HoverCardDemo() {
  return <div className="flex flex-col items-start gap-4">
    <p className="text-paragraph-sm text-text-sub-600">Hover or focus a link to preview its destination.</p>
    <HoverCard.Root delay={300} closeDelay={150}>
      <HoverCard.Trigger render={<NextLink href="/docs/v2/introduction" />}>CoreUI v2</HoverCard.Trigger>
      <HoverCard.Content align="start">
        <HoverCard.Arrow />
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-10 bg-primary-alpha-10 text-label-md text-primary-base">UI</span>
          <div className="min-w-0 space-y-1">
            <p className="text-label-md text-text-strong-950">CoreUI v2</p>
            <p className="text-paragraph-sm text-text-sub-600">Components powered by UI SDK, styled with CoreUI.</p>
            <p className="pt-1 text-paragraph-xs text-text-sub-600">Open the documentation to explore the components.</p>
          </div>
        </div>
      </HoverCard.Content>
    </HoverCard.Root>
    <div className="flex flex-wrap items-center gap-2">
      <HoverCard.Root disabled delay={300} closeDelay={150}>
        <HoverCard.Trigger render={<NextLink href="/docs/v2/ui/button" />}>V2 Button</HoverCard.Trigger>
        <HoverCard.Content><p>Button component documentation.</p></HoverCard.Content>
      </HoverCard.Root>
      <span className="text-paragraph-xs text-text-sub-600">Preview disabled; the link still works.</span>
    </div>
  </div>;
}`;
