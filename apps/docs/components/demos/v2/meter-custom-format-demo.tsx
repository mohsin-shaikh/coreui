import * as Meter from '@/components/ui/v2/meter';

export default function MeterCustomFormatDemo() {
  return (
    <Meter.Root
      value={125}
      max={250}
      format={(value) => `${value} GB / 250 GB`}
      getValueLabel={(value) => `${value} of 250 gigabytes used`}
      className="max-w-sm"
    >
      <div className="flex items-center justify-between gap-3">
        <Meter.Label>Storage used</Meter.Label>
        <Meter.Value />
      </div>
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
    </Meter.Root>
  );
}

export const code = `import * as Meter from '@/components/ui/v2/meter';

export function MeterCustomFormatDemo() {
  return (
    <Meter.Root
      value={125}
      max={250}
      format={(value) => \`\${value} GB / 250 GB\`}
      getValueLabel={(value) => \`\${value} of 250 gigabytes used\`}
      className="max-w-sm"
    >
      <div className="flex items-center justify-between gap-3">
        <Meter.Label>Storage used</Meter.Label>
        <Meter.Value />
      </div>
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
    </Meter.Root>
  );
}`;
