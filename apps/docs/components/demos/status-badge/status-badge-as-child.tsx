import { RiForbidFill } from '@remixicon/react';

import * as StatusBadge from '@coreui/ui-v1/status-badge';

export default function StatusBadgeAsChild() {
  return (
    <StatusBadge.Root asChild>
      <button type='button'>
        <StatusBadge.Icon as={RiForbidFill} />
        Badge
      </button>
    </StatusBadge.Root>
  );
}

export const code = `import { RiForbidFill } from '@remixicon/react';

import * as StatusBadge from '@coreui/ui-v1/status-badge';

export function StatusBadgeAsChild() {
  return (
    <StatusBadge.Root asChild>
      <button type='button'>
        <StatusBadge.Icon as={RiForbidFill} />
        Badge
      </button>
    </StatusBadge.Root>
  );
}
`;
