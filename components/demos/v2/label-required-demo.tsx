import * as Input from '@/components/ui/v2/input';
import * as Label from '@/components/ui/v2/label';

export default function LabelRequiredDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Label.Root htmlFor="label-required-email">
        Email
        <Label.Asterisk />
      </Label.Root>
      <Input.Root>
        <Input.Control id="label-required-email" type="email" required />
      </Input.Root>
    </div>
  );
}

export const code = `import * as Input from '@/components/ui/v2/input';
import * as Label from '@/components/ui/v2/label';

export function LabelRequiredDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Label.Root htmlFor="label-required-email">
        Email
        <Label.Asterisk />
      </Label.Root>
      <Input.Root>
        <Input.Control id="label-required-email" type="email" required />
      </Input.Root>
    </div>
  );
}`;
