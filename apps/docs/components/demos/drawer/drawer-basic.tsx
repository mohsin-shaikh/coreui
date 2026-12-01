'use client';

import * as React from 'react';

import * as Button from '@coreui/ui-v1/button';
import * as Drawer from '@coreui/ui-v1/drawer';

export default function DrawerBasic() {
  return (
    <Drawer.Root>
      <Drawer.Trigger asChild>
        <Button.Root variant='neutral' mode='stroke' onClick={() => {}}>
          Open Drawer
        </Button.Root>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Drawer Title</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body>
          <div className='text-paragraph-sm text-text-sub-600 flex h-full items-center justify-center text-center'>
            Drawer Body Content
          </div>
        </Drawer.Body>

        <Drawer.Footer className='border-t'>
          <Button.Root
            variant='neutral'
            mode='stroke'
            size='medium'
            className='w-full'
          >
            Footer Button
          </Button.Root>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer.Root>
  );
}

export const code = `'use client';

import * as React from 'react';

import * as Button from '@coreui/ui-v1/button';
import * as Drawer from '@coreui/ui-v1/drawer';

export function DrawerBasic() {
  return (
    <Drawer.Root>
      <Drawer.Trigger asChild>
        <Button.Root variant='neutral' mode='stroke' onClick={() => {}}>
          Open Drawer
        </Button.Root>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Drawer Title</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body>
          <div className='text-paragraph-sm text-text-sub-600 flex h-full items-center justify-center text-center'>
            Drawer Body Content
          </div>
        </Drawer.Body>

        <Drawer.Footer className='border-t'>
          <Button.Root
            variant='neutral'
            mode='stroke'
            size='medium'
            className='w-full'
          >
            Footer Button
          </Button.Root>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer.Root>
  );
}
`;
