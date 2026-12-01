import * as Tooltip from '@/components/ui/v2/tooltip';

const sizes = ['xsmall', 'small', 'medium'] as const;

export default function TooltipSizeDemo() {
  return (
    <>
      {sizes.map((size) => (
        <Tooltip.Root key={size}>
          <Tooltip.Trigger>{size}</Tooltip.Trigger>
          <Tooltip.Content size={size}>Insert tooltip description here.</Tooltip.Content>
        </Tooltip.Root>
      ))}
    </>
  );
}

export const code = `import * as Tooltip from '@/components/ui/v2/tooltip';

const sizes = ['xsmall', 'small', 'medium'] as const;

export function TooltipSizeDemo() {
  return (
    <>
      {sizes.map((size) => (
        <Tooltip.Root key={size}>
          <Tooltip.Trigger>{size}</Tooltip.Trigger>
          <Tooltip.Content size={size}>Insert tooltip description here.</Tooltip.Content>
        </Tooltip.Root>
      ))}
    </>
  );
}`;
