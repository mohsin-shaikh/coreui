import * as DatePicker from '@/components/ui/v2/date-picker';

export default function DatePickerRangeDemo() {
  return (
    <div className="w-full max-w-sm">
      <DatePicker.Root mode="range" aria-label="Trip dates" defaultMonth="2026-12" months={2}>
        <DatePicker.Group>
          <DatePicker.Input aria-label="Start date" />
          <span aria-hidden="true" className="text-text-sub-600">–</span>
          <DatePicker.Input end aria-label="End date" />
          <DatePicker.Trigger aria-label="Choose trip dates" />
        </DatePicker.Group>
        <DatePicker.Content aria-label="Choose trip dates" />
      </DatePicker.Root>
    </div>
  );
}

export const code = `import * as DatePicker from '@/components/ui/v2/date-picker';

export function DatePickerRangeDemo() {
  return (
    <div className="w-full max-w-sm">
      <DatePicker.Root mode="range" aria-label="Trip dates" defaultMonth="2026-12" months={2}>
        <DatePicker.Group>
          <DatePicker.Input aria-label="Start date" />
          <span aria-hidden="true" className="text-text-sub-600">–</span>
          <DatePicker.Input end aria-label="End date" />
          <DatePicker.Trigger aria-label="Choose trip dates" />
        </DatePicker.Group>
        <DatePicker.Content aria-label="Choose trip dates" />
      </DatePicker.Root>
    </div>
  );
}`;
