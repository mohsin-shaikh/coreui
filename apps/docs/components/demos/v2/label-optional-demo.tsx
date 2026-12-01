import * as Input from '@/components/ui/v2/input';
import * as Label from '@/components/ui/v2/label';

export default function LabelOptionalDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Label.Root htmlFor="label-optional-company">
        Company <Label.Sub>(optional)</Label.Sub>
      </Label.Root>
      <Input.Root>
        <Input.Control id="label-optional-company" />
      </Input.Root>
    </div>
  );
}

export const code = `import * as Input from '@/components/ui/v2/input';
import * as Label from '@/components/ui/v2/label';

export function LabelOptionalDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Label.Root htmlFor="label-optional-company">
        Company <Label.Sub>(optional)</Label.Sub>
      </Label.Root>
      <Input.Root>
        <Input.Control id="label-optional-company" />
      </Input.Root>
    </div>
  );
}`;
