import * as Tooltip from '@/components/ui/v2/tooltip';

export default function TooltipRichContentDemo() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>Storage</Tooltip.Trigger>
      <Tooltip.Content size="medium" variant="light" className="flex max-w-60 flex-col gap-1">
        <span className="text-label-sm text-text-strong-950">18 GB of 20 GB used</span>
        <span className="text-paragraph-xs text-text-sub-600">Files in the trash still count.</span>
      </Tooltip.Content>
    </Tooltip.Root>
  );
}

export const code = `import * as Tooltip from '@/components/ui/v2/tooltip';

export function TooltipRichContentDemo() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>Storage</Tooltip.Trigger>
      <Tooltip.Content size="medium" variant="light" className="flex max-w-60 flex-col gap-1">
        <span className="text-label-sm text-text-strong-950">18 GB of 20 GB used</span>
        <span className="text-paragraph-xs text-text-sub-600">Files in the trash still count.</span>
      </Tooltip.Content>
    </Tooltip.Root>
  );
}`;
