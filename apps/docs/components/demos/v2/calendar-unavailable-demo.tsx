import * as Calendar from '@coreui/ui/calendar';

export default function CalendarUnavailableDemo() {
  return <Calendar.Root aria-label="Delivery date" defaultMonth="2026-12" min="2026-12-03" max="2026-12-24" unavailable={{ weekday: [0, 6] }} />;
}

export const code = `import * as Calendar from '@coreui/ui/calendar';

export function CalendarUnavailableDemo() {
  return <Calendar.Root aria-label="Delivery date" defaultMonth="2026-12" min="2026-12-03" max="2026-12-24" unavailable={{ weekday: [0, 6] }} />;
}`;
