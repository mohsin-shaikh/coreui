import { RiArrowRightLine } from '@remixicon/react';

import * as Button from '@/components/ui/v2/button';

export default function ButtonWithIconDemo() {
  return (
    <Button.Root>
      Button
      <Button.Icon>
        <RiArrowRightLine />
      </Button.Icon>
    </Button.Root>
  );
}

export const code = `import { RiArrowRightLine } from '@remixicon/react';

import * as Button from '@/components/ui/v2/button';

export function ButtonWithIconDemo() {
  return (
    <Button.Root>
      Button
      <Button.Icon>
        <RiArrowRightLine />
      </Button.Icon>
    </Button.Root>
  );
}`;
