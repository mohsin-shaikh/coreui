import * as Field from '@/components/ui/v2/field';
import * as NumberInput from '@/components/ui/v2/number-input';

export default function NumberInputCurrencyDemo() {
  return (
    <Field.Root className="w-full max-w-xs">
      <Field.Label>Unit price</Field.Label>
      <NumberInput.Root defaultValue={19.99} min={0} step={0.01} locale="en-US" format={{ style: 'currency', currency: 'USD' }}>
        <NumberInput.Group>
          <NumberInput.Decrement aria-label="Decrease price" />
          <NumberInput.Control />
          <NumberInput.Increment aria-label="Increase price" />
        </NumberInput.Group>
      </NumberInput.Root>
    </Field.Root>
  );
}

export const code = `import * as Field from '@/components/ui/v2/field';
import * as NumberInput from '@/components/ui/v2/number-input';

export function NumberInputCurrencyDemo() {
  return (
    <Field.Root className="w-full max-w-xs">
      <Field.Label>Unit price</Field.Label>
      <NumberInput.Root defaultValue={19.99} min={0} step={0.01} locale="en-US" format={{ style: 'currency', currency: 'USD' }}>
        <NumberInput.Group>
          <NumberInput.Decrement aria-label="Decrease price" />
          <NumberInput.Control />
          <NumberInput.Increment aria-label="Increase price" />
        </NumberInput.Group>
      </NumberInput.Root>
    </Field.Root>
  );
}`;
