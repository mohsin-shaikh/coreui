import * as Calendar from '@/components/ui/v2/calendar';

export default function CalendarTwoMonthsDemo() {
  return <Calendar.Root aria-label="Booking dates" mode="range" months={2} defaultMonth="2026-12" />;
}

export const code = `import * as Calendar from '@/components/ui/v2/calendar';

export function CalendarTwoMonthsDemo() {
  return <Calendar.Root aria-label="Booking dates" mode="range" months={2} defaultMonth="2026-12" />;
}`;
