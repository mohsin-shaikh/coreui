import { RiArrowLeftRightLine } from '@remixicon/react';

import * as Field from '@coreui/ui/field';
import * as NumberInput from '@coreui/ui/number-input';

export default function NumberInputScrubAreaDemo() {
  return (
    <Field.Root className="w-full max-w-xs">
      <NumberInput.Root defaultValue={24} min={0} max={200}>
        <NumberInput.ScrubArea pixelsPerStep={4}>
          <Field.Label>Width</Field.Label>
          <NumberInput.ScrubAreaCursor>
            <RiArrowLeftRightLine />
          </NumberInput.ScrubAreaCursor>
        </NumberInput.ScrubArea>
        <NumberInput.Group>
          <NumberInput.Control />
        </NumberInput.Group>
      </NumberInput.Root>
    </Field.Root>
  );
}

export const code = `import { RiArrowLeftRightLine } from '@remixicon/react';

import * as Field from '@coreui/ui/field';
import * as NumberInput from '@coreui/ui/number-input';

export function NumberInputScrubAreaDemo() {
  return (
    <Field.Root className="w-full max-w-xs">
      <NumberInput.Root defaultValue={24} min={0} max={200}>
        <NumberInput.ScrubArea pixelsPerStep={4}>
          <Field.Label>Width</Field.Label>
          <NumberInput.ScrubAreaCursor>
            <RiArrowLeftRightLine />
          </NumberInput.ScrubAreaCursor>
        </NumberInput.ScrubArea>
        <NumberInput.Group>
          <NumberInput.Control />
        </NumberInput.Group>
      </NumberInput.Root>
    </Field.Root>
  );
}`;
