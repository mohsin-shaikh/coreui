import { RiInformationFill } from '@remixicon/react';

import * as Hint from '@coreui/ui-v1/hint';

export default function HintHasError() {
  return (
    <Hint.Root hasError>
      <Hint.Icon as={RiInformationFill} />
      This is a hint text to help user.
    </Hint.Root>
  );
}

export const code = `import { RiInformationFill } from '@remixicon/react';

import * as Hint from '@coreui/ui-v1/hint';

export function HintHasError() {
  return (
    <Hint.Root hasError>
      <Hint.Icon as={RiInformationFill} />
      This is a hint text to help user.
    </Hint.Root>
  );
}`;
