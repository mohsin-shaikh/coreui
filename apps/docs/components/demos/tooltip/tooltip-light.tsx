'use client';

import * as Button from '@coreui/ui-v1/button';
import * as Tooltip from '@coreui/ui-v1/tooltip';

export default function TooltipLight() {
  return (
    <Tooltip.Provider>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <Button.Root variant="neutral" mode="stroke">
            Hover or focus
          </Button.Root>
        </Tooltip.Trigger>
        <Tooltip.Content variant="light">
          Insert tooltip description here.
        </Tooltip.Content>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

export const code = `'use client';

import * as Button from '@coreui/ui-v1/button';
import * as Tooltip from '@coreui/ui-v1/tooltip';

export function TooltipLight() {
  return (
    <Tooltip.Provider>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <Button.Root variant='neutral' mode='stroke'>
            Hover or focus
          </Button.Root>
        </Tooltip.Trigger>
        <Tooltip.Content variant='light'>
          Insert tooltip description here.
        </Tooltip.Content>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}`;
