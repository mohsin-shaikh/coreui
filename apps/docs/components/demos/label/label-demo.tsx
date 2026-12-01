import * as Label from '@coreui/ui-v1/label';

export default function LabelDemo() {
  return (
    <Label.Root htmlFor='last-name'>
      Last Name
      <Label.Asterisk />
      <Label.Sub>(Optional)</Label.Sub>
    </Label.Root>
  );
}

export const code = `import * as Label from '@coreui/ui-v1/label';

export function LabelDemo() {
  return (
    <Label.Root htmlFor='last-name'>
      Last Name
      <Label.Asterisk />
      <Label.Sub>(Optional)</Label.Sub>
    </Label.Root>
  );
}`;
