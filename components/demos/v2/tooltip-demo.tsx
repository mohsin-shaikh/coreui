import * as Tooltip from '@/components/ui/v2/tooltip';

export default function TooltipDemo() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>Hover or focus</Tooltip.Trigger>
      <Tooltip.Content>Insert tooltip description here.</Tooltip.Content>
    </Tooltip.Root>
  );
}

export const code = `import * as Tooltip from '@/components/ui/v2/tooltip';

export function TooltipDemo() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>Hover or focus</Tooltip.Trigger>
      <Tooltip.Content>Insert tooltip description here.</Tooltip.Content>
    </Tooltip.Root>
  );
}`;
