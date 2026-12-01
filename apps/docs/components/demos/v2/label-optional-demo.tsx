import * as Input from '@coreui/ui/input';
import * as Label from '@coreui/ui/label';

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

export const code = `import * as Input from '@coreui/ui/input';
import * as Label from '@coreui/ui/label';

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
