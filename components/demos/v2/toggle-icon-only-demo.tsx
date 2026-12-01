import { RiBold, RiItalic, RiUnderline } from '@remixicon/react';

import * as Toggle from '@/components/ui/v2/toggle';

export default function ToggleIconOnlyDemo() {
  return (
    <Toggle.Group multiple aria-label="Text formatting">
      <Toggle.Root value="bold" aria-label="Bold">
        <Toggle.Icon>
          <RiBold />
        </Toggle.Icon>
      </Toggle.Root>
      <Toggle.Root value="italic" aria-label="Italic">
        <Toggle.Icon>
          <RiItalic />
        </Toggle.Icon>
      </Toggle.Root>
      <Toggle.Root value="underline" aria-label="Underline">
        <Toggle.Icon>
          <RiUnderline />
        </Toggle.Icon>
      </Toggle.Root>
    </Toggle.Group>
  );
}

export const code = `import { RiBold, RiItalic, RiUnderline } from '@remixicon/react';

import * as Toggle from '@/components/ui/v2/toggle';

export function ToggleIconOnlyDemo() {
  return (
    <Toggle.Group multiple aria-label="Text formatting">
      <Toggle.Root value="bold" aria-label="Bold">
        <Toggle.Icon>
          <RiBold />
        </Toggle.Icon>
      </Toggle.Root>
      <Toggle.Root value="italic" aria-label="Italic">
        <Toggle.Icon>
          <RiItalic />
        </Toggle.Icon>
      </Toggle.Root>
      <Toggle.Root value="underline" aria-label="Underline">
        <Toggle.Icon>
          <RiUnderline />
        </Toggle.Icon>
      </Toggle.Root>
    </Toggle.Group>
  );
}`;
