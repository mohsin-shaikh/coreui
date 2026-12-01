import * as Checkbox from '@/components/ui/v2/checkbox';
import * as Label from '@/components/ui/v2/label';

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

export const code = `import * as Checkbox from '@/components/ui/v2/checkbox';
import * as Label from '@/components/ui/v2/label';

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
