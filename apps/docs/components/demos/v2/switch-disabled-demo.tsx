import * as Switch from '@coreui/ui/switch';

export default function SwitchDisabledDemo() {
  return (
    <>
      <Switch.Root disabled aria-label="Disabled, off" />
      <Switch.Root disabled defaultChecked aria-label="Disabled, on" />
    </>
  );
}

export const code = `import * as Switch from '@coreui/ui/switch';

export function SwitchDisabledDemo() {
  return (
    <>
      <Switch.Root disabled aria-label="Disabled, off" />
      <Switch.Root disabled defaultChecked aria-label="Disabled, on" />
    </>
  );
}`;
