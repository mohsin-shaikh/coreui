import * as ProgressBar from '@/components/ui/v2/progress-bar';

export default function ProgressBarAdvancedDemo() {
  return (
    <ProgressBar.Root value={80} color="orange" className="max-w-sm" aria-describedby="storage-note">
      <div className="flex items-center justify-between gap-3">
        <ProgressBar.Label>Data storage</ProgressBar.Label>
        <ProgressBar.Value className="text-text-sub-600" />
      </div>
      <ProgressBar.Track>
        <ProgressBar.Indicator />
      </ProgressBar.Track>
      <p id="storage-note" className="text-paragraph-sm text-text-sub-600">
        Upgrade to unlock unlimited storage.{' '}
        <a href="#" className="text-label-sm text-primary-base underline underline-offset-2">
          Upgrade
        </a>
      </p>
    </ProgressBar.Root>
  );
}

export const code = `import * as ProgressBar from '@/components/ui/v2/progress-bar';

export function ProgressBarAdvancedDemo() {
  return (
    <ProgressBar.Root value={80} color="orange" className="max-w-sm" aria-describedby="storage-note">
      <div className="flex items-center justify-between gap-3">
        <ProgressBar.Label>Data storage</ProgressBar.Label>
        <ProgressBar.Value className="text-text-sub-600" />
      </div>
      <ProgressBar.Track>
        <ProgressBar.Indicator />
      </ProgressBar.Track>
      <p id="storage-note" className="text-paragraph-sm text-text-sub-600">
        Upgrade to unlock unlimited storage.{' '}
        <a href="#" className="text-label-sm text-primary-base underline underline-offset-2">
          Upgrade
        </a>
      </p>
    </ProgressBar.Root>
  );
}`;
