'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as ScrollArea from '@/components/ui/v2/scroll-area';

const components = [
  'Accordion', 'Avatar', 'Button', 'Button Group', 'Checkbox', 'Collapsible',
  'Dialog', 'Digit Input', 'Divider', 'Drawer', 'Dropdown', 'Field', 'Input',
  'Label', 'Number Input', 'Pagination', 'Password Input', 'Popover',
  'Progress Bar', 'Progress Circle', 'Radio', 'Rating', 'Segmented Control',
  'Select', 'Slider', 'Switch', 'Tabs', 'Textarea', 'Toggle', 'Tooltip',
];
const tokens = ['Color', 'Typography', 'Spacing', 'Radius', 'Shadow', 'Motion'];

export default function ScrollAreaDemo() {
  const [catalogue] = useState(ScrollArea.createScrollAreaController);

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="flex flex-col gap-3">
        <p className="text-label-sm text-text-strong-950">Components</p>
        <div className="flex flex-wrap gap-3">
          <Button.Root type="button" onClick={() => catalogue.scrollToStart({ behavior: 'instant' })}>Back to top</Button.Root>
          <Button.Root type="button" onClick={() => catalogue.scrollToEnd({ behavior: 'instant' })}>Jump to bottom</Button.Root>
        </div>
        <ScrollArea.Root controller={catalogue} type="auto" className="h-64 w-full bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200">
          <ScrollArea.Viewport role="region" aria-label="Component catalogue">
            <ScrollArea.Content className="p-4 pe-5">
              <ul className="divide-y divide-stroke-soft-200">
                {components.map((name) => <li key={name} className="py-3 text-paragraph-sm text-text-sub-600">{name}</li>)}
              </ul>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-label-sm text-text-strong-950">Design tokens</p>
        <ScrollArea.Root type="auto" className="h-36 w-full bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200">
          <ScrollArea.Viewport role="region" aria-label="Design token categories">
            <ScrollArea.Content className="p-4 pb-5">
              <ul className="flex w-max gap-3">
                {tokens.map((name) => <li key={name} className="flex h-24 w-36 shrink-0 items-center justify-center rounded-10 bg-bg-weak-50 text-label-sm text-text-sub-600">{name}</li>)}
              </ul>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation="horizontal"><ScrollArea.Thumb /></ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </div>
    </div>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as ScrollArea from '@/components/ui/v2/scroll-area';

const components = [
  'Accordion', 'Avatar', 'Button', 'Button Group', 'Checkbox', 'Collapsible',
  'Dialog', 'Digit Input', 'Divider', 'Drawer', 'Dropdown', 'Field', 'Input',
  'Label', 'Number Input', 'Pagination', 'Password Input', 'Popover',
  'Progress Bar', 'Progress Circle', 'Radio', 'Rating', 'Segmented Control',
  'Select', 'Slider', 'Switch', 'Tabs', 'Textarea', 'Toggle', 'Tooltip',
];
const tokens = ['Color', 'Typography', 'Spacing', 'Radius', 'Shadow', 'Motion'];

export function ScrollAreaDemo() {
  const [catalogue] = useState(ScrollArea.createScrollAreaController);

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="flex flex-col gap-3">
        <p className="text-label-sm text-text-strong-950">Components</p>
        <div className="flex flex-wrap gap-3">
          <Button.Root type="button" onClick={() => catalogue.scrollToStart({ behavior: 'instant' })}>Back to top</Button.Root>
          <Button.Root type="button" onClick={() => catalogue.scrollToEnd({ behavior: 'instant' })}>Jump to bottom</Button.Root>
        </div>
        <ScrollArea.Root controller={catalogue} type="auto" className="h-64 w-full bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200">
          <ScrollArea.Viewport role="region" aria-label="Component catalogue">
            <ScrollArea.Content className="p-4 pe-5">
              <ul className="divide-y divide-stroke-soft-200">
                {components.map((name) => <li key={name} className="py-3 text-paragraph-sm text-text-sub-600">{name}</li>)}
              </ul>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-label-sm text-text-strong-950">Design tokens</p>
        <ScrollArea.Root type="auto" className="h-36 w-full bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200">
          <ScrollArea.Viewport role="region" aria-label="Design token categories">
            <ScrollArea.Content className="p-4 pb-5">
              <ul className="flex w-max gap-3">
                {tokens.map((name) => <li key={name} className="flex h-24 w-36 shrink-0 items-center justify-center rounded-10 bg-bg-weak-50 text-label-sm text-text-sub-600">{name}</li>)}
              </ul>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation="horizontal"><ScrollArea.Thumb /></ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </div>
    </div>
  );
}`;
