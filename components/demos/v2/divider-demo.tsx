import * as Divider from '@/components/ui/v2/divider';

export default function DividerDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-label-sm text-text-strong-950">Sophia Chen</p>
          <p className="text-paragraph-sm text-text-sub-600">Product designer</p>
        </div>
        <Divider.Root aria-label="Profile sections" />
        <p className="text-paragraph-sm text-text-sub-600">
          Building clear, thoughtful interfaces.
        </p>
      </div>
      <div className="flex items-center justify-center gap-6">
        <div className="text-center">
          <p className="text-label-lg text-text-strong-950">24</p>
          <p className="text-paragraph-xs text-text-sub-600">Projects</p>
        </div>
        <Divider.Root orientation="vertical" aria-label="Activity metrics" />
        <div className="text-center">
          <p className="text-label-lg text-text-strong-950">1,280</p>
          <p className="text-paragraph-xs text-text-sub-600">Followers</p>
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <Divider.Root decorative className="flex-1" />
        <span className="shrink-0 text-subheading-2xs text-text-soft-400">OR</span>
        <Divider.Root decorative className="flex-1" />
      </div>
    </div>
  );
}

export const code = `import * as Divider from '@/components/ui/v2/divider';

export function DividerDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-label-sm text-text-strong-950">Sophia Chen</p>
          <p className="text-paragraph-sm text-text-sub-600">Product designer</p>
        </div>
        <Divider.Root aria-label="Profile sections" />
        <p className="text-paragraph-sm text-text-sub-600">
          Building clear, thoughtful interfaces.
        </p>
      </div>
      <div className="flex items-center justify-center gap-6">
        <div className="text-center">
          <p className="text-label-lg text-text-strong-950">24</p>
          <p className="text-paragraph-xs text-text-sub-600">Projects</p>
        </div>
        <Divider.Root orientation="vertical" aria-label="Activity metrics" />
        <div className="text-center">
          <p className="text-label-lg text-text-strong-950">1,280</p>
          <p className="text-paragraph-xs text-text-sub-600">Followers</p>
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <Divider.Root decorative className="flex-1" />
        <span className="shrink-0 text-subheading-2xs text-text-soft-400">OR</span>
        <Divider.Root decorative className="flex-1" />
      </div>
    </div>
  );
}`;
