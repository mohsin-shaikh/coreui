import * as Input from '@coreui/ui/input';
import * as Label from '@coreui/ui/label';

export default function LabelDisabledDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Label.Root htmlFor="label-disabled-id" disabled>
        Account ID
      </Label.Root>
      <Input.Root>
        <Input.Control id="label-disabled-id" defaultValue="acc_4821" disabled />
      </Input.Root>
    </div>
  );
}

export const code = `import * as Input from '@coreui/ui/input';
import * as Label from '@coreui/ui/label';

export function LabelDisabledDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Label.Root htmlFor="label-disabled-id" disabled>
        Account ID
      </Label.Root>
      <Input.Root>
        <Input.Control id="label-disabled-id" defaultValue="acc_4821" disabled />
      </Input.Root>
    </div>
  );
}`;
