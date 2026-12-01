import * as DigitInput from '@/components/ui/v2/digit-input';

export default function DigitInputHasErrorDemo() {
  return (
    <DigitInput.Root maxLength={4} aria-label="Verification code" hasError defaultValue="12">
      <DigitInput.Group>
        <DigitInput.Slot index={0} />
        <DigitInput.Slot index={1} />
        <DigitInput.Slot index={2} />
        <DigitInput.Slot index={3} />
      </DigitInput.Group>
    </DigitInput.Root>
  );
}

export const code = `import * as DigitInput from '@/components/ui/v2/digit-input';

export function DigitInputHasErrorDemo() {
  return (
    <DigitInput.Root maxLength={4} aria-label="Verification code" hasError defaultValue="12">
      <DigitInput.Group>
        <DigitInput.Slot index={0} />
        <DigitInput.Slot index={1} />
        <DigitInput.Slot index={2} />
        <DigitInput.Slot index={3} />
      </DigitInput.Group>
    </DigitInput.Root>
  );
}`;
