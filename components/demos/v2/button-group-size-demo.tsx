import * as ButtonGroup from '@/components/ui/v2/button-group';

const sizes = ['small', 'xsmall', 'xxsmall'] as const;

export default function ButtonGroupSizeDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      {sizes.map((size) => (
        <ButtonGroup.Root key={size} size={size} defaultValue={['day']} deselectable={false} aria-label={`Range, ${size}`}>
          <ButtonGroup.Item value="day">Day</ButtonGroup.Item>
          <ButtonGroup.Item value="week">Week</ButtonGroup.Item>
          <ButtonGroup.Item value="month">Month</ButtonGroup.Item>
        </ButtonGroup.Root>
      ))}
    </div>
  );
}

export const code = `import * as ButtonGroup from '@/components/ui/v2/button-group';

const sizes = ['small', 'xsmall', 'xxsmall'] as const;

export function ButtonGroupSizeDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      {sizes.map((size) => (
        <ButtonGroup.Root key={size} size={size} defaultValue={['day']} deselectable={false} aria-label={\`Range, \${size}\`}>
          <ButtonGroup.Item value="day">Day</ButtonGroup.Item>
          <ButtonGroup.Item value="week">Week</ButtonGroup.Item>
          <ButtonGroup.Item value="month">Month</ButtonGroup.Item>
        </ButtonGroup.Root>
      ))}
    </div>
  );
}`;
