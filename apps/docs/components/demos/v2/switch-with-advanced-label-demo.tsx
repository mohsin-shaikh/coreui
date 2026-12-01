import * as Switch from '@/components/ui/v2/switch';
import * as Label from '@/components/ui/v2/label';

export default function SwitchWithAdvancedLabelDemo() {
  return (
    <div className="flex w-full max-w-sm items-start gap-2">
      <Switch.Root id="switch-security" defaultChecked aria-describedby="switch-security-description" />
      <div className="flex flex-col gap-1">
        <Label.Root htmlFor="switch-security" className="text-paragraph-sm">
          Security alerts
          <Label.Sub>(Recommended)</Label.Sub>
        </Label.Root>
        <p id="switch-security-description" className="text-paragraph-xs text-text-sub-600">
          Get an email when someone signs in from a new device.
        </p>
      </div>
    </div>
  );
}

export const code = `import * as Switch from '@/components/ui/v2/switch';
import * as Label from '@/components/ui/v2/label';

export function SwitchWithAdvancedLabelDemo() {
  return (
    <div className="flex w-full max-w-sm items-start gap-2">
      <Switch.Root id="switch-security" defaultChecked aria-describedby="switch-security-description" />
      <div className="flex flex-col gap-1">
        <Label.Root htmlFor="switch-security" className="text-paragraph-sm">
          Security alerts
          <Label.Sub>(Recommended)</Label.Sub>
        </Label.Root>
        <p id="switch-security-description" className="text-paragraph-xs text-text-sub-600">
          Get an email when someone signs in from a new device.
        </p>
      </div>
    </div>
  );
}`;
