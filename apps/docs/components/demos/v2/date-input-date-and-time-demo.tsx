import * as DateInput from '@coreui/ui/date-input';
import * as Field from '@coreui/ui/field';

export default function DateInputDateAndTimeDemo() {
  return (
    <Field.Root className="w-full max-w-sm">
      <Field.Label>Departure</Field.Label>
      <DateInput.Root granularity="minute" hourCycle={24} locale="en-GB" defaultValue="2026-12-18T14:30" />
    </Field.Root>
  );
}

export const code = `import * as DateInput from '@coreui/ui/date-input';
import * as Field from '@coreui/ui/field';

export function DateInputDateAndTimeDemo() {
  return (
    <Field.Root className="w-full max-w-sm">
      <Field.Label>Departure</Field.Label>
      <DateInput.Root granularity="minute" hourCycle={24} locale="en-GB" defaultValue="2026-12-18T14:30" />
    </Field.Root>
  );
}`;
