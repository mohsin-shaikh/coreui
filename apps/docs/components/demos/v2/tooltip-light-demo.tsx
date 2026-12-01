import * as Tooltip from '@coreui/ui/tooltip';

export default function TooltipLightDemo() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>Hover or focus</Tooltip.Trigger>
      <Tooltip.Content variant="light">Insert tooltip description here.</Tooltip.Content>
    </Tooltip.Root>
  );
}

export const code = `import * as Tooltip from '@coreui/ui/tooltip';

export function TooltipLightDemo() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>Hover or focus</Tooltip.Trigger>
      <Tooltip.Content variant="light">Insert tooltip description here.</Tooltip.Content>
    </Tooltip.Root>
  );
}`;
