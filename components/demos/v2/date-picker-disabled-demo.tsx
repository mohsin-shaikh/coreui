import * as DatePicker from '@/components/ui/v2/date-picker';
import * as Field from '@/components/ui/v2/field';

export default function DatePickerDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>Start date</Field.Label>
      <DatePicker.Root defaultValue="2026-12-16" disabled>
        <DatePicker.Group>
          <DatePicker.Input />
          <DatePicker.Trigger aria-label="Choose start date" />
        </DatePicker.Group>
        <DatePicker.Content aria-label="Choose start date" />
      </DatePicker.Root>
    </Field.Root>
  );
}

export const code = `import * as DatePicker from '@/components/ui/v2/date-picker';
import * as Field from '@/components/ui/v2/field';

export function DatePickerDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>Start date</Field.Label>
      <DatePicker.Root defaultValue="2026-12-16" disabled>
        <DatePicker.Group>
          <DatePicker.Input />
          <DatePicker.Trigger aria-label="Choose start date" />
        </DatePicker.Group>
        <DatePicker.Content aria-label="Choose start date" />
      </DatePicker.Root>
    </Field.Root>
  );
}`;
