import Link from 'next/link';
import { RiAddLine } from '@remixicon/react';

import * as CompactButton from '@coreui/ui-v1/compact-button';

export default function CompactButtonAsChild() {
  return (
    <CompactButton.Root asChild>
      <Link href="#">
        <CompactButton.Icon as={RiAddLine} />
      </Link>
    </CompactButton.Root>
  );
}

export const code = `import Link from 'next/link';
import { RiAddLine } from '@remixicon/react';

import * as CompactButton from '@coreui/ui-v1/compact-button';

export default function CompactButtonAsChild() {
  return (
    <CompactButton.Root asChild>
      <Link href="#">
        <CompactButton.Icon as={RiAddLine} />
      </Link>
    </CompactButton.Root>
  );
}`;
