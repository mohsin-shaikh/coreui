import * as Calendar from '@coreui/ui/calendar';

export default function CalendarTwoMonthsDemo() {
  return <Calendar.Root aria-label="Booking dates" mode="range" months={2} defaultMonth="2026-12" />;
}

export const code = `import * as Calendar from '@coreui/ui/calendar';

export function CalendarTwoMonthsDemo() {
  return <Calendar.Root aria-label="Booking dates" mode="range" months={2} defaultMonth="2026-12" />;
}`;
