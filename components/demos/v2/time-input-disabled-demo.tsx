import * as Field from '@/components/ui/v2/field';
import * as TimeInput from '@/components/ui/v2/time-input';

export default function TimeInputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-xs">
      <Field.Label>Meeting time</Field.Label>
      <TimeInput.Root locale="en-US" defaultValue="09:30" disabled />
    </Field.Root>
  );
}

export const code = `import * as Field from '@/components/ui/v2/field';
import * as TimeInput from '@/components/ui/v2/time-input';

export function TimeInputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-xs">
      <Field.Label>Meeting time</Field.Label>
      <TimeInput.Root locale="en-US" defaultValue="09:30" disabled />
    </Field.Root>
  );
}`;
