import * as Checkbox from '@coreui/ui/checkbox';

export default function CheckboxDisabledDemo() {
  return (
    <>
      <Checkbox.Root disabled aria-label="Disabled, off" />
      <Checkbox.Root disabled defaultChecked aria-label="Disabled, on" />
    </>
  );
}

export const code = `import * as Checkbox from '@coreui/ui/checkbox';

export function CheckboxDisabledDemo() {
  return (
    <>
      <Checkbox.Root disabled aria-label="Disabled, off" />
      <Checkbox.Root disabled defaultChecked aria-label="Disabled, on" />
    </>
  );
}`;
