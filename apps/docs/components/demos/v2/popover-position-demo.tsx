import * as Popover from '@/components/ui/v2/popover';

const sides = ['top', 'right', 'bottom', 'left'] as const;

export default function PopoverPositionDemo() {
  return (
    <>
      {sides.map((side) => (
        <Popover.Root key={side}>
          <Popover.Trigger>{side}</Popover.Trigger>
          <Popover.Content side={side} className="w-60">
            <Popover.Title>Opens on the {side}</Popover.Title>
            <Popover.Description>Insert popover description here.</Popover.Description>
          </Popover.Content>
        </Popover.Root>
      ))}
    </>
  );
}

export const code = `import * as Popover from '@/components/ui/v2/popover';

const sides = ['top', 'right', 'bottom', 'left'] as const;

export function PopoverPositionDemo() {
  return (
    <>
      {sides.map((side) => (
        <Popover.Root key={side}>
          <Popover.Trigger>{side}</Popover.Trigger>
          <Popover.Content side={side} className="w-60">
            <Popover.Title>Opens on the {side}</Popover.Title>
            <Popover.Description>Insert popover description here.</Popover.Description>
          </Popover.Content>
        </Popover.Root>
      ))}
    </>
  );
}`;
