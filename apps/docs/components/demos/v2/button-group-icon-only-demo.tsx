import { RiAlignCenter, RiAlignLeft, RiAlignRight } from '@remixicon/react';

import * as ButtonGroup from '@/components/ui/v2/button-group';

export default function ButtonGroupIconOnlyDemo() {
  return (
    <ButtonGroup.Root defaultValue={['left']} deselectable={false} aria-label="Text alignment">
      <ButtonGroup.Item value="left" aria-label="Align left" className="px-2.5">
        <ButtonGroup.Icon className="mx-0">
          <RiAlignLeft />
        </ButtonGroup.Icon>
      </ButtonGroup.Item>
      <ButtonGroup.Item value="center" aria-label="Align center" className="px-2.5">
        <ButtonGroup.Icon className="mx-0">
          <RiAlignCenter />
        </ButtonGroup.Icon>
      </ButtonGroup.Item>
      <ButtonGroup.Item value="right" aria-label="Align right" className="px-2.5">
        <ButtonGroup.Icon className="mx-0">
          <RiAlignRight />
        </ButtonGroup.Icon>
      </ButtonGroup.Item>
    </ButtonGroup.Root>
  );
}

export const code = `import { RiAlignCenter, RiAlignLeft, RiAlignRight } from '@remixicon/react';

import * as ButtonGroup from '@/components/ui/v2/button-group';

export function ButtonGroupIconOnlyDemo() {
  return (
    <ButtonGroup.Root defaultValue={['left']} deselectable={false} aria-label="Text alignment">
      <ButtonGroup.Item value="left" aria-label="Align left" className="px-2.5">
        <ButtonGroup.Icon className="mx-0">
          <RiAlignLeft />
        </ButtonGroup.Icon>
      </ButtonGroup.Item>
      <ButtonGroup.Item value="center" aria-label="Align center" className="px-2.5">
        <ButtonGroup.Icon className="mx-0">
          <RiAlignCenter />
        </ButtonGroup.Icon>
      </ButtonGroup.Item>
      <ButtonGroup.Item value="right" aria-label="Align right" className="px-2.5">
        <ButtonGroup.Icon className="mx-0">
          <RiAlignRight />
        </ButtonGroup.Icon>
      </ButtonGroup.Item>
    </ButtonGroup.Root>
  );
}`;
