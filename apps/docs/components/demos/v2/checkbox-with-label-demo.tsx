import * as Checkbox from '@coreui/ui/checkbox';
import * as Label from '@coreui/ui/label';

export default function CheckboxWithLabelDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox.Root id="checkbox-updates" />
      <Label.Root htmlFor="checkbox-updates" className="text-paragraph-sm">
        Product updates
        <Label.Sub>(Monthly)</Label.Sub>
      </Label.Root>
    </div>
  );
}

export const code = `import * as Checkbox from '@coreui/ui/checkbox';
import * as Label from '@coreui/ui/label';

export function CheckboxWithLabelDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox.Root id="checkbox-updates" />
      <Label.Root htmlFor="checkbox-updates" className="text-paragraph-sm">
        Product updates
        <Label.Sub>(Monthly)</Label.Sub>
      </Label.Root>
    </div>
  );
}`;
