import * as Field from '@coreui/ui/field';
import * as TimeInput from '@coreui/ui/time-input';

export default function TimeInputSecondsDemo() {
  return (
    <Field.Root className="w-full max-w-xs">
      <Field.Label>Lap time</Field.Label>
      <TimeInput.Root locale="en-US" granularity="second" defaultValue="09:30:15" />
    </Field.Root>
  );
}

export const code = `import * as Field from '@coreui/ui/field';
import * as TimeInput from '@coreui/ui/time-input';

export function TimeInputSecondsDemo() {
  return (
    <Field.Root className="w-full max-w-xs">
      <Field.Label>Lap time</Field.Label>
      <TimeInput.Root locale="en-US" granularity="second" defaultValue="09:30:15" />
    </Field.Root>
  );
}`;
