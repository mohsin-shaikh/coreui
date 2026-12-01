import * as Divider from '@/components/ui/v2/divider';

export default function DividerLineSpacingDemo() {
  return (
    <div className="w-full max-w-sm">
      <Divider.Root variant="line-spacing" />
    </div>
  );
}

export const code = `import * as Divider from '@/components/ui/v2/divider';

export function DividerLineSpacingDemo() {
  return (
    <div className="w-full max-w-sm">
      <Divider.Root variant="line-spacing" />
    </div>
  );
}`;
