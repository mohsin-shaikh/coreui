import * as Tooltip from '@/components/ui/v2/tooltip';

const sides = ['top', 'right', 'bottom', 'left'] as const;

export default function TooltipPositionDemo() {
  return (
    <>
      {sides.map((side) => (
        <Tooltip.Root key={side}>
          <Tooltip.Trigger>{side}</Tooltip.Trigger>
          <Tooltip.Content side={side}>Opens on the {side}.</Tooltip.Content>
        </Tooltip.Root>
      ))}
    </>
  );
}

export const code = `import * as Tooltip from '@/components/ui/v2/tooltip';

const sides = ['top', 'right', 'bottom', 'left'] as const;

export function TooltipPositionDemo() {
  return (
    <>
      {sides.map((side) => (
        <Tooltip.Root key={side}>
          <Tooltip.Trigger>{side}</Tooltip.Trigger>
          <Tooltip.Content side={side}>Opens on the {side}.</Tooltip.Content>
        </Tooltip.Root>
      ))}
    </>
  );
}`;
