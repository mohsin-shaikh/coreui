import * as Field from '@coreui/ui/field';
import * as TimeInput from '@coreui/ui/time-input';

export default function TimeInput24HourDemo() {
  return (
    <Field.Root className="w-full max-w-xs">
      <Field.Label>Departure</Field.Label>
      <TimeInput.Root locale="en-GB" hourCycle={24} defaultValue="18:45" />
    </Field.Root>
  );
}

export const code = `import * as Field from '@coreui/ui/field';
import * as TimeInput from '@coreui/ui/time-input';

export function TimeInput24HourDemo() {
  return (
    <Field.Root className="w-full max-w-xs">
      <Field.Label>Departure</Field.Label>
      <TimeInput.Root locale="en-GB" hourCycle={24} defaultValue="18:45" />
    </Field.Root>
  );
}`;
