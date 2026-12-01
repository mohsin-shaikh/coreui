import * as Switch from '@/components/ui/v2/switch';
import * as Label from '@/components/ui/v2/label';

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

export const code = `import * as Switch from '@/components/ui/v2/switch';
import * as Label from '@/components/ui/v2/label';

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
