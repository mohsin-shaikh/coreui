import * as Toggle from '@coreui/ui/toggle';

export default function ToggleDisabledDemo() {
  return (
    <>
      <Toggle.Root disabled>Pin document</Toggle.Root>
      <Toggle.Root disabled defaultPressed>
        Pinned
      </Toggle.Root>
    </>
  );
}

export const code = `import * as Toggle from '@coreui/ui/toggle';

export function ToggleDisabledDemo() {
  return (
    <>
      <Toggle.Root disabled>Pin document</Toggle.Root>
      <Toggle.Root disabled defaultPressed>
        Pinned
      </Toggle.Root>
    </>
  );
}`;
