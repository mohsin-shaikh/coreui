import * as Toggle from '@/components/ui/v2/toggle';

export default function ToggleSingleDemo() {
  return (
    <Toggle.Group defaultValue={['week']} aria-label="Range">
      <Toggle.Root value="day">Day</Toggle.Root>
      <Toggle.Root value="week">Week</Toggle.Root>
      <Toggle.Root value="month">Month</Toggle.Root>
    </Toggle.Group>
  );
}

export const code = `import * as Toggle from '@/components/ui/v2/toggle';

export function ToggleSingleDemo() {
  return (
    <Toggle.Group defaultValue={['week']} aria-label="Range">
      <Toggle.Root value="day">Day</Toggle.Root>
      <Toggle.Root value="week">Week</Toggle.Root>
      <Toggle.Root value="month">Month</Toggle.Root>
    </Toggle.Group>
  );
}`;
