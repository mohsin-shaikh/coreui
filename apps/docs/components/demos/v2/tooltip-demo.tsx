import * as Tooltip from '@coreui/ui/tooltip';

export default function TooltipDemo() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>Hover or focus</Tooltip.Trigger>
      <Tooltip.Content>Insert tooltip description here.</Tooltip.Content>
    </Tooltip.Root>
  );
}

export const code = `import * as Tooltip from '@coreui/ui/tooltip';

export function TooltipDemo() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>Hover or focus</Tooltip.Trigger>
      <Tooltip.Content>Insert tooltip description here.</Tooltip.Content>
    </Tooltip.Root>
  );
}`;
