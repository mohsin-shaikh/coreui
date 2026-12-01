import * as Radio from '@coreui/ui/radio';
import * as Label from '@coreui/ui/label';

export default function RadioWithLabelDemo() {
  return (
    <Radio.Group defaultValue="monthly" aria-label="Billing">
      <div className="flex items-center gap-2">
        <Radio.Item value="monthly" id="radio-monthly" />
        <Label.Root htmlFor="radio-monthly" className="text-paragraph-sm">
          Monthly
        </Label.Root>
      </div>
      <div className="flex items-center gap-2">
        <Radio.Item value="yearly" id="radio-yearly" />
        <Label.Root htmlFor="radio-yearly" className="text-paragraph-sm">
          Yearly
          <Label.Sub>(Save 20%)</Label.Sub>
        </Label.Root>
      </div>
    </Radio.Group>
  );
}

export const code = `import * as Radio from '@coreui/ui/radio';
import * as Label from '@coreui/ui/label';

export function RadioWithLabelDemo() {
  return (
    <Radio.Group defaultValue="monthly" aria-label="Billing">
      <div className="flex items-center gap-2">
        <Radio.Item value="monthly" id="radio-monthly" />
        <Label.Root htmlFor="radio-monthly" className="text-paragraph-sm">
          Monthly
        </Label.Root>
      </div>
      <div className="flex items-center gap-2">
        <Radio.Item value="yearly" id="radio-yearly" />
        <Label.Root htmlFor="radio-yearly" className="text-paragraph-sm">
          Yearly
          <Label.Sub>(Save 20%)</Label.Sub>
        </Label.Root>
      </div>
    </Radio.Group>
  );
}`;
