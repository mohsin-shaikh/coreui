import {
  RiEqualizer3Fill,
  RiMoonLine,
  RiSunLine,
} from '@remixicon/react';

import * as SegmentedControl from '@/components/ui/v2/segmented-control';

export default function SegmentedControlDemo() {
  return (
    <div className="w-full max-w-sm">
      <SegmentedControl.Root aria-label="Theme" name="theme" defaultValue="system">
        <SegmentedControl.Indicator />
        <SegmentedControl.Item value="light">
          <RiSunLine className="size-5 shrink-0" aria-hidden="true" />
          Light
        </SegmentedControl.Item>
        <SegmentedControl.Item value="dark">
          <RiMoonLine className="size-5 shrink-0" aria-hidden="true" />
          Dark
        </SegmentedControl.Item>
        <SegmentedControl.Item value="system">
          <RiEqualizer3Fill className="size-5 shrink-0" aria-hidden="true" />
          System
        </SegmentedControl.Item>
      </SegmentedControl.Root>
    </div>
  );
}

export const code = `import {
  RiEqualizer3Fill,
  RiMoonLine,
  RiSunLine,
} from '@remixicon/react';

import * as SegmentedControl from '@/components/ui/v2/segmented-control';

export function SegmentedControlDemo() {
  return (
    <div className="w-full max-w-sm">
      <SegmentedControl.Root aria-label="Theme" name="theme" defaultValue="system">
        <SegmentedControl.Indicator />
        <SegmentedControl.Item value="light">
          <RiSunLine className="size-5 shrink-0" aria-hidden="true" />
          Light
        </SegmentedControl.Item>
        <SegmentedControl.Item value="dark">
          <RiMoonLine className="size-5 shrink-0" aria-hidden="true" />
          Dark
        </SegmentedControl.Item>
        <SegmentedControl.Item value="system">
          <RiEqualizer3Fill className="size-5 shrink-0" aria-hidden="true" />
          System
        </SegmentedControl.Item>
      </SegmentedControl.Root>
    </div>
  );
}`;
