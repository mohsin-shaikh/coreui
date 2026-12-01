'use client';

import * as React from 'react';

import * as Tooltip from '@coreui/ui-v1/tooltip';

export function DocsTooltipProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Tooltip.Provider delayDuration={200} skipDelayDuration={0}>
      {children}
    </Tooltip.Provider>
  );
}
