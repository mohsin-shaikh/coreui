import { RiLayoutGridLine, RiListUnordered } from '@remixicon/react';

import * as SegmentedControl from '@/components/ui/v2/segmented-control';

export default function SegmentedControlIconOnlyDemo() {
  return (
    <div className="w-28">
      <SegmentedControl.Root aria-label="Layout" defaultValue="grid">
        <SegmentedControl.Indicator />
        <SegmentedControl.Item value="grid" aria-label="Grid">
          <RiLayoutGridLine className="size-5 shrink-0" aria-hidden="true" />
        </SegmentedControl.Item>
        <SegmentedControl.Item value="list" aria-label="List">
          <RiListUnordered className="size-5 shrink-0" aria-hidden="true" />
        </SegmentedControl.Item>
      </SegmentedControl.Root>
    </div>
  );
}

export const code = `import { RiLayoutGridLine, RiListUnordered } from '@remixicon/react';

import * as SegmentedControl from '@/components/ui/v2/segmented-control';

export function SegmentedControlIconOnlyDemo() {
  return (
    <div className="w-28">
      <SegmentedControl.Root aria-label="Layout" defaultValue="grid">
        <SegmentedControl.Indicator />
        <SegmentedControl.Item value="grid" aria-label="Grid">
          <RiLayoutGridLine className="size-5 shrink-0" aria-hidden="true" />
        </SegmentedControl.Item>
        <SegmentedControl.Item value="list" aria-label="List">
          <RiListUnordered className="size-5 shrink-0" aria-hidden="true" />
        </SegmentedControl.Item>
      </SegmentedControl.Root>
    </div>
  );
}`;
