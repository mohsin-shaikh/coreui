import * as ProgressCircle from '@/components/ui/v2/progress-circle';

const colors = ['primary', 'blue', 'red', 'orange', 'green'] as const;

export default function ProgressCircleColorDemo() {
  return (
    <>
      {colors.map((color) => (
        <ProgressCircle.Root key={color} size="56" color={color} value={70} aria-label={`${color} progress`} />
      ))}
    </>
  );
}

export const code = `import * as ProgressCircle from '@/components/ui/v2/progress-circle';

const colors = ['primary', 'blue', 'red', 'orange', 'green'] as const;

export function ProgressCircleColorDemo() {
  return (
    <>
      {colors.map((color) => (
        <ProgressCircle.Root key={color} size="56" color={color} value={70} aria-label={\`\${color} progress\`} />
      ))}
    </>
  );
}`;
