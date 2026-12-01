import { RiArrowLeftRightLine } from '@remixicon/react';

import * as Field from '@/components/ui/v2/field';
import * as NumberInput from '@/components/ui/v2/number-input';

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

import * as Field from '@/components/ui/v2/field';
import * as NumberInput from '@/components/ui/v2/number-input';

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
