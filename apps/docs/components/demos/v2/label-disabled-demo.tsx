import * as Input from '@/components/ui/v2/input';
import * as Label from '@/components/ui/v2/label';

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

export const code = `import * as Input from '@/components/ui/v2/input';
import * as Label from '@/components/ui/v2/label';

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
