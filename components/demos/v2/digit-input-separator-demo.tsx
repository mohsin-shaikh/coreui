import * as DigitInput from '@/components/ui/v2/digit-input';

export default function DigitInputSeparatorDemo() {
  return (
    <DigitInput.Root maxLength={6} aria-label="Verification code">
      <DigitInput.Group>
        <DigitInput.Slot index={0} />
        <DigitInput.Slot index={1} />
        <DigitInput.Slot index={2} />
        <DigitInput.Separator />
        <DigitInput.Slot index={3} />
        <DigitInput.Slot index={4} />
        <DigitInput.Slot index={5} />
      </DigitInput.Group>
    </DigitInput.Root>
  );
}

export const code = `import * as DigitInput from '@/components/ui/v2/digit-input';

export function DigitInputSeparatorDemo() {
  return (
    <DigitInput.Root maxLength={6} aria-label="Verification code">
      <DigitInput.Group>
        <DigitInput.Slot index={0} />
        <DigitInput.Slot index={1} />
        <DigitInput.Slot index={2} />
        <DigitInput.Separator />
        <DigitInput.Slot index={3} />
        <DigitInput.Slot index={4} />
        <DigitInput.Slot index={5} />
      </DigitInput.Group>
    </DigitInput.Root>
  );
}`;
