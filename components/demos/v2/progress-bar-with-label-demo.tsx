import * as ProgressBar from '@/components/ui/v2/progress-bar';

export default function ProgressBarWithLabelDemo() {
  return (
    <ProgressBar.Root value={40} className="max-w-sm">
      <div className="flex items-center justify-between gap-3">
        <ProgressBar.Label>Uploading files</ProgressBar.Label>
        <ProgressBar.Value />
      </div>
      <ProgressBar.Track>
        <ProgressBar.Indicator />
      </ProgressBar.Track>
    </ProgressBar.Root>
  );
}

export const code = `import * as ProgressBar from '@/components/ui/v2/progress-bar';

export function ProgressBarWithLabelDemo() {
  return (
    <ProgressBar.Root value={40} className="max-w-sm">
      <div className="flex items-center justify-between gap-3">
        <ProgressBar.Label>Uploading files</ProgressBar.Label>
        <ProgressBar.Value />
      </div>
      <ProgressBar.Track>
        <ProgressBar.Indicator />
      </ProgressBar.Track>
    </ProgressBar.Root>
  );
}`;
