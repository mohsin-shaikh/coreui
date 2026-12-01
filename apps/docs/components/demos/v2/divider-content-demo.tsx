import * as Divider from '@coreui/ui/divider';

export default function DividerContentDemo() {
  return (
    <div className="w-full max-w-sm">
      <Divider.Label variant="content">
        <span className="text-label-sm text-text-sub-600">Show 12 more</span>
      </Divider.Label>
    </div>
  );
}

export const code = `import * as Divider from '@coreui/ui/divider';

export function DividerContentDemo() {
  return (
    <div className="w-full max-w-sm">
      <Divider.Label variant="content">
        <span className="text-label-sm text-text-sub-600">Show 12 more</span>
      </Divider.Label>
    </div>
  );
}`;
