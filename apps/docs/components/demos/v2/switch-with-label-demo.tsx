import * as Switch from '@coreui/ui/switch';
import * as Label from '@coreui/ui/label';

export default function SwitchWithLabelDemo() {
  return (
    <div className="flex items-center gap-2">
      <Switch.Root id="switch-updates" />
      <Label.Root htmlFor="switch-updates" className="text-paragraph-sm">
        Product updates
        <Label.Sub>(Monthly)</Label.Sub>
      </Label.Root>
    </div>
  );
}

export const code = `import * as Switch from '@coreui/ui/switch';
import * as Label from '@coreui/ui/label';

export function SwitchWithLabelDemo() {
  return (
    <div className="flex items-center gap-2">
      <Switch.Root id="switch-updates" />
      <Label.Root htmlFor="switch-updates" className="text-paragraph-sm">
        Product updates
        <Label.Sub>(Monthly)</Label.Sub>
      </Label.Root>
    </div>
  );
}`;
