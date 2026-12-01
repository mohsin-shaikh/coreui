'use client';

import NextLink from 'next/link';
import * as NavigationMenu from '@/components/ui/v2/navigation-menu';

const guides = [
  { title: 'V2 introduction', href: '/docs/v2/introduction', description: 'Start building with the UI SDK components.' },
  { title: 'V1 installation', href: '/docs/v1/installation', description: 'Set up the stable CoreUI component library.' },
];
const components = [
  { title: 'Button', href: '/docs/v2/ui/button', description: 'Actions with loading and disabled states.' },
  { title: 'Tabs', href: '/docs/v2/ui/tabs', description: 'Switch between related panels.' },
  { title: 'Calendar', href: '/docs/v2/ui/calendar', description: 'Choose dates from an accessible grid.' },
  { title: 'Date Picker', href: '/docs/v2/ui/date-picker', description: 'Type a date or choose from a popup.' },
];

export default function NavigationMenuDemo() {
  return <NavigationMenu.Root aria-label="CoreUI documentation">
    <NavigationMenu.List>
      <NavigationMenu.Item value="overview"><NavigationMenu.Link current render={<NextLink href="/docs/v2/ui/navigation-menu" />}>Overview</NavigationMenu.Link></NavigationMenu.Item>
      <NavigationMenu.Item value="guides">
        <NavigationMenu.Trigger>Guides</NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <ul className="space-y-1">{guides.map((page) => <li key={page.href}><NavigationMenu.Link aria-label={page.title} aria-description={page.description} render={<NextLink href={page.href} />}><span className="text-label-sm">{page.title}</span><span className="text-paragraph-xs text-text-sub-600">{page.description}</span></NavigationMenu.Link></li>)}</ul>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item value="components">
        <NavigationMenu.Trigger>Components</NavigationMenu.Trigger>
        <NavigationMenu.Content className="w-96">
          <ul className="grid gap-1 sm:grid-cols-2">{components.map((page) => <li key={page.href}><NavigationMenu.Link aria-label={page.title} aria-description={page.description} render={<NextLink href={page.href} />}><span className="text-label-sm">{page.title}</span><span className="text-paragraph-xs text-text-sub-600">{page.description}</span></NavigationMenu.Link></li>)}</ul>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item value="resources"><NavigationMenu.Trigger disabled>Resources</NavigationMenu.Trigger><NavigationMenu.Content>More resources are coming soon.</NavigationMenu.Content></NavigationMenu.Item>
    </NavigationMenu.List>
    <NavigationMenu.Indicator />
    <NavigationMenu.Viewport />
  </NavigationMenu.Root>;
}

export const code = `'use client';

import NextLink from 'next/link';
import * as NavigationMenu from '@/components/ui/v2/navigation-menu';

const guides = [
  { title: 'V2 introduction', href: '/docs/v2/introduction', description: 'Start building with the UI SDK components.' },
  { title: 'V1 installation', href: '/docs/v1/installation', description: 'Set up the stable CoreUI component library.' },
];
const components = [
  { title: 'Button', href: '/docs/v2/ui/button', description: 'Actions with loading and disabled states.' },
  { title: 'Tabs', href: '/docs/v2/ui/tabs', description: 'Switch between related panels.' },
  { title: 'Calendar', href: '/docs/v2/ui/calendar', description: 'Choose dates from an accessible grid.' },
  { title: 'Date Picker', href: '/docs/v2/ui/date-picker', description: 'Type a date or choose from a popup.' },
];

export function NavigationMenuDemo() {
  return <NavigationMenu.Root aria-label="CoreUI documentation">
    <NavigationMenu.List>
      <NavigationMenu.Item value="overview"><NavigationMenu.Link current render={<NextLink href="/docs/v2/ui/navigation-menu" />}>Overview</NavigationMenu.Link></NavigationMenu.Item>
      <NavigationMenu.Item value="guides">
        <NavigationMenu.Trigger>Guides</NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <ul className="space-y-1">{guides.map((page) => <li key={page.href}><NavigationMenu.Link aria-label={page.title} aria-description={page.description} render={<NextLink href={page.href} />}><span className="text-label-sm">{page.title}</span><span className="text-paragraph-xs text-text-sub-600">{page.description}</span></NavigationMenu.Link></li>)}</ul>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item value="components">
        <NavigationMenu.Trigger>Components</NavigationMenu.Trigger>
        <NavigationMenu.Content className="w-96">
          <ul className="grid gap-1 sm:grid-cols-2">{components.map((page) => <li key={page.href}><NavigationMenu.Link aria-label={page.title} aria-description={page.description} render={<NextLink href={page.href} />}><span className="text-label-sm">{page.title}</span><span className="text-paragraph-xs text-text-sub-600">{page.description}</span></NavigationMenu.Link></li>)}</ul>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item value="resources"><NavigationMenu.Trigger disabled>Resources</NavigationMenu.Trigger><NavigationMenu.Content>More resources are coming soon.</NavigationMenu.Content></NavigationMenu.Item>
    </NavigationMenu.List>
    <NavigationMenu.Indicator />
    <NavigationMenu.Viewport />
  </NavigationMenu.Root>;
}`;
