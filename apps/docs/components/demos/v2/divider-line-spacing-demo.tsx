import * as Divider from '@coreui/ui/divider';

export default function DividerLineSpacingDemo() {
  return (
    <div className="w-full max-w-sm">
      <Divider.Root variant="line-spacing" />
    </div>
  );
}

export const code = `import * as Divider from '@coreui/ui/divider';

export function DividerLineSpacingDemo() {
  return (
    <div className="w-full max-w-sm">
      <Divider.Root variant="line-spacing" />
    </div>
  );
}`;
