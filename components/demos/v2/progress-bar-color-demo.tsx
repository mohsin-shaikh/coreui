import * as ProgressBar from '@/components/ui/v2/progress-bar';

const colors = ['blue', 'red', 'orange', 'green'] as const;

export default function ProgressBarColorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {colors.map((color) => (
        <ProgressBar.Root key={color} value={60} color={color} aria-label={`${color} progress`}>
          <ProgressBar.Track>
            <ProgressBar.Indicator />
          </ProgressBar.Track>
        </ProgressBar.Root>
      ))}
    </div>
  );
}

export const code = `import * as ProgressBar from '@/components/ui/v2/progress-bar';

const colors = ['blue', 'red', 'orange', 'green'] as const;

export function ProgressBarColorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {colors.map((color) => (
        <ProgressBar.Root key={color} value={60} color={color} aria-label={\`\${color} progress\`}>
          <ProgressBar.Track>
            <ProgressBar.Indicator />
          </ProgressBar.Track>
        </ProgressBar.Root>
      ))}
    </div>
  );
}`;
