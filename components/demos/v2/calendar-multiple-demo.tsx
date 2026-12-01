import * as Calendar from '@/components/ui/v2/calendar';

export default function CalendarMultipleDemo() {
  return <Calendar.Root aria-label="Available days" mode="multiple" defaultMonth="2026-12" defaultValue={['2026-12-08', '2026-12-10', '2026-12-15']} />;
}

export const code = `import * as Calendar from '@/components/ui/v2/calendar';

export function CalendarMultipleDemo() {
  return <Calendar.Root aria-label="Available days" mode="multiple" defaultMonth="2026-12" defaultValue={['2026-12-08', '2026-12-10', '2026-12-15']} />;
}`;
