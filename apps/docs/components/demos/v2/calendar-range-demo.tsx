import * as Calendar from '@coreui/ui/calendar';

export default function CalendarRangeDemo() {
  return <Calendar.Root aria-label="Trip dates" mode="range" defaultMonth="2026-12" defaultValue={['2026-12-21', '2026-12-24']} />;
}

export const code = `import * as Calendar from '@coreui/ui/calendar';

export function CalendarRangeDemo() {
  return <Calendar.Root aria-label="Trip dates" mode="range" defaultMonth="2026-12" defaultValue={['2026-12-21', '2026-12-24']} />;
}`;
