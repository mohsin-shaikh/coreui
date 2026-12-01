import * as ProgressCircle from '@/components/ui/v2/progress-circle';

const sizes = ['80', '72', '64', '56', '48', '44'] as const;

export default function ProgressCircleSizeDemo() {
  return (
    <>
      {sizes.map((size) => (
        <ProgressCircle.Root key={size} size={size} value={60} aria-label={`Progress, ${size} pixels`} />
      ))}
    </>
  );
}

export const code = `import * as ProgressCircle from '@/components/ui/v2/progress-circle';

const sizes = ['80', '72', '64', '56', '48', '44'] as const;

export function ProgressCircleSizeDemo() {
  return (
    <>
      {sizes.map((size) => (
        <ProgressCircle.Root key={size} size={size} value={60} aria-label={\`Progress, \${size} pixels\`} />
      ))}
    </>
  );
}`;
