import * as Field from '@/components/ui/v2/field';
import * as NumberInput from '@/components/ui/v2/number-input';

export default function NumberInputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-xs">
      <Field.Label>Quantity</Field.Label>
      <NumberInput.Root defaultValue={2} disabled>
        <NumberInput.Group>
          <NumberInput.Decrement aria-label="Decrease quantity" />
          <NumberInput.Control />
          <NumberInput.Increment aria-label="Increase quantity" />
        </NumberInput.Group>
      </NumberInput.Root>
    </Field.Root>
  );
}

export const code = `import * as Field from '@/components/ui/v2/field';
import * as NumberInput from '@/components/ui/v2/number-input';

export function NumberInputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-xs">
      <Field.Label>Quantity</Field.Label>
      <NumberInput.Root defaultValue={2} disabled>
        <NumberInput.Group>
          <NumberInput.Decrement aria-label="Decrease quantity" />
          <NumberInput.Control />
          <NumberInput.Increment aria-label="Increase quantity" />
        </NumberInput.Group>
      </NumberInput.Root>
    </Field.Root>
  );
}`;
