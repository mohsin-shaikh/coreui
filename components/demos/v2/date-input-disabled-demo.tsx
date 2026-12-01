import * as DateInput from '@/components/ui/v2/date-input';
import * as Field from '@/components/ui/v2/field';

export default function DateInputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>Start date</Field.Label>
      <DateInput.Root locale="en-US" defaultValue="2026-12-16" disabled />
    </Field.Root>
  );
}

export const code = `import * as DateInput from '@/components/ui/v2/date-input';
import * as Field from '@/components/ui/v2/field';

export function DateInputDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>Start date</Field.Label>
      <DateInput.Root locale="en-US" defaultValue="2026-12-16" disabled />
    </Field.Root>
  );
}`;
