import * as Meter from '@/components/ui/v2/meter';

const meters = [
  { label: 'Battery', value: 82, color: 'green' },
  { label: 'API quota', value: 94, color: 'orange' },
  { label: 'Seats', value: 100, color: 'red' },
  { label: 'Storage', value: 50, color: 'blue' },
] as const;

export default function MeterColorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {meters.map((meter) => (
        <Meter.Root key={meter.label} value={meter.value} color={meter.color}>
          <div className="flex items-center justify-between gap-3">
            <Meter.Label>{meter.label}</Meter.Label>
            <Meter.Value />
          </div>
          <Meter.Track>
            <Meter.Indicator />
          </Meter.Track>
        </Meter.Root>
      ))}
    </div>
  );
}

export const code = `import * as Meter from '@/components/ui/v2/meter';

const meters = [
  { label: 'Battery', value: 82, color: 'green' },
  { label: 'API quota', value: 94, color: 'orange' },
  { label: 'Seats', value: 100, color: 'red' },
  { label: 'Storage', value: 50, color: 'blue' },
] as const;

export function MeterColorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {meters.map((meter) => (
        <Meter.Root key={meter.label} value={meter.value} color={meter.color}>
          <div className="flex items-center justify-between gap-3">
            <Meter.Label>{meter.label}</Meter.Label>
            <Meter.Value />
          </div>
          <Meter.Track>
            <Meter.Indicator />
          </Meter.Track>
        </Meter.Root>
      ))}
    </div>
  );
}`;
