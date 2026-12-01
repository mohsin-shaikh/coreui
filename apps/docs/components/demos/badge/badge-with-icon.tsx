import { RiStarFill } from '@remixicon/react';

import * as Badge from '@coreui/ui-v1/badge';

export default function BadgeWithIcon() {
  return (
    <Badge.Root>
      Badge
      <Badge.Icon as={RiStarFill} />
    </Badge.Root>
  );
}

export const code = `import { RiStarFill } from '@remixicon/react';

import * as Badge from '@coreui/ui-v1/badge';

export default function BadgeWithIcon() {
  return (
    <Badge.Root>
      Badge
      <Badge.Icon as={RiStarFill} />
    </Badge.Root>
  );
}`;
