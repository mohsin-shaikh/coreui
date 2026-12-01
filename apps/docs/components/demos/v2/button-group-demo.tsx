import {
  RiGalleryLine,
  RiLayoutGridLine,
  RiListUnordered,
} from '@remixicon/react';

import * as ButtonGroup from '@/components/ui/v2/button-group';

export default function ButtonGroupDemo() {
  return (
    <ButtonGroup.Root
      defaultValue={['grid']}
      deselectable={false}
      aria-label="View"
    >
      <ButtonGroup.Item value="grid">
        <ButtonGroup.Icon>
          <RiLayoutGridLine />
        </ButtonGroup.Icon>
        Grid view
      </ButtonGroup.Item>
      <ButtonGroup.Item value="list">
        <ButtonGroup.Icon>
          <RiListUnordered />
        </ButtonGroup.Icon>
        List view
      </ButtonGroup.Item>
      <ButtonGroup.Item value="gallery">
        <ButtonGroup.Icon>
          <RiGalleryLine />
        </ButtonGroup.Icon>
        Gallery view
      </ButtonGroup.Item>
    </ButtonGroup.Root>
  );
}

export const code = `import {
  RiGalleryLine,
  RiLayoutGridLine,
  RiListUnordered,
} from '@remixicon/react';

import * as ButtonGroup from '@/components/ui/v2/button-group';

export function ButtonGroupDemo() {
  return (
    <ButtonGroup.Root
      defaultValue={['grid']}
      deselectable={false}
      aria-label="View"
    >
      <ButtonGroup.Item value="grid">
        <ButtonGroup.Icon>
          <RiLayoutGridLine />
        </ButtonGroup.Icon>
        Grid view
      </ButtonGroup.Item>
      <ButtonGroup.Item value="list">
        <ButtonGroup.Icon>
          <RiListUnordered />
        </ButtonGroup.Icon>
        List view
      </ButtonGroup.Item>
      <ButtonGroup.Item value="gallery">
        <ButtonGroup.Icon>
          <RiGalleryLine />
        </ButtonGroup.Icon>
        Gallery view
      </ButtonGroup.Item>
    </ButtonGroup.Root>
  );
}`;
