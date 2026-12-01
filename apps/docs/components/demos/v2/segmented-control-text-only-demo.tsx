import * as SegmentedControl from '@/components/ui/v2/segmented-control';

export default function SegmentedControlTextOnlyDemo() {
  return (
    <div className="w-full max-w-sm">
      <SegmentedControl.Root aria-label="Billing period" defaultValue="monthly">
        <SegmentedControl.Indicator />
        <SegmentedControl.Item value="monthly">Monthly</SegmentedControl.Item>
        <SegmentedControl.Item value="yearly">Yearly</SegmentedControl.Item>
      </SegmentedControl.Root>
    </div>
  );
}

export const code = `import * as SegmentedControl from '@/components/ui/v2/segmented-control';

export function SegmentedControlTextOnlyDemo() {
  return (
    <div className="w-full max-w-sm">
      <SegmentedControl.Root aria-label="Billing period" defaultValue="monthly">
        <SegmentedControl.Indicator />
        <SegmentedControl.Item value="monthly">Monthly</SegmentedControl.Item>
        <SegmentedControl.Item value="yearly">Yearly</SegmentedControl.Item>
      </SegmentedControl.Root>
    </div>
  );
}`;
