import * as Divider from '@coreui/ui/divider';

export default function DividerSolidTextDemo() {
  return (
    <div className="w-full max-w-sm">
      <Divider.Label variant="solid-text">Today</Divider.Label>
    </div>
  );
}

export const code = `import * as Divider from '@coreui/ui/divider';

export function DividerSolidTextDemo() {
  return (
    <div className="w-full max-w-sm">
      <Divider.Label variant="solid-text">Today</Divider.Label>
    </div>
  );
}`;
