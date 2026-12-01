import * as Field from '@/components/ui/v2/field';
import * as TimeInput from '@/components/ui/v2/time-input';

export default function TimeInputSecondsDemo() {
  return (
    <Field.Root className="w-full max-w-xs">
      <Field.Label>Lap time</Field.Label>
      <TimeInput.Root locale="en-US" granularity="second" defaultValue="09:30:15" />
    </Field.Root>
  );
}

export const code = `import * as Field from '@/components/ui/v2/field';
import * as TimeInput from '@/components/ui/v2/time-input';

export function TimeInputSecondsDemo() {
  return (
    <Field.Root className="w-full max-w-xs">
      <Field.Label>Lap time</Field.Label>
      <TimeInput.Root locale="en-US" granularity="second" defaultValue="09:30:15" />
    </Field.Root>
  );
}`;
