import * as Divider from '@/components/ui/v2/divider';

export default function DividerTextDemo() {
  return (
    <div className="w-full max-w-sm">
      <Divider.Label variant="text">Recent files</Divider.Label>
    </div>
  );
}

export const code = `import * as Divider from '@/components/ui/v2/divider';

export function DividerTextDemo() {
  return (
    <div className="w-full max-w-sm">
      <Divider.Label variant="text">Recent files</Divider.Label>
    </div>
  );
}`;
