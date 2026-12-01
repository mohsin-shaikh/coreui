import { RiArrowRightLine } from '@remixicon/react';

import * as Button from '@coreui/ui/button';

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

import * as Button from '@coreui/ui/button';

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
