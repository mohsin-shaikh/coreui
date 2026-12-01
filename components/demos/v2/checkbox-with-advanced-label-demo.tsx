import * as Checkbox from '@/components/ui/v2/checkbox';
import * as Label from '@/components/ui/v2/label';

export default function CheckboxWithAdvancedLabelDemo() {
  return (
    <div className="flex w-full max-w-sm items-start gap-2">
      <Checkbox.Root id="checkbox-security" defaultChecked aria-describedby="checkbox-security-description" />
      <div className="flex flex-col gap-1">
        <Label.Root htmlFor="checkbox-security" className="text-paragraph-sm">
          Security alerts
          <Label.Sub>(Recommended)</Label.Sub>
        </Label.Root>
        <p id="checkbox-security-description" className="text-paragraph-xs text-text-sub-600">
          Get an email when someone signs in from a new device.
        </p>
      </div>
    </div>
  );
}

export const code = `import * as Checkbox from '@/components/ui/v2/checkbox';
import * as Label from '@/components/ui/v2/label';

export function CheckboxWithAdvancedLabelDemo() {
  return (
    <div className="flex w-full max-w-sm items-start gap-2">
      <Checkbox.Root id="checkbox-security" defaultChecked aria-describedby="checkbox-security-description" />
      <div className="flex flex-col gap-1">
        <Label.Root htmlFor="checkbox-security" className="text-paragraph-sm">
          Security alerts
          <Label.Sub>(Recommended)</Label.Sub>
        </Label.Root>
        <p id="checkbox-security-description" className="text-paragraph-xs text-text-sub-600">
          Get an email when someone signs in from a new device.
        </p>
      </div>
    </div>
  );
}`;
