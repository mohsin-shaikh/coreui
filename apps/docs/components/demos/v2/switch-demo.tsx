import * as Switch from '@/components/ui/v2/switch';

export default function SwitchDemo() {
  return (
    <label className="flex items-center gap-2 text-paragraph-sm text-text-strong-950">
      <Switch.Root />
      Weekly digest
    </label>
  );
}

export const code = `import * as Switch from '@/components/ui/v2/switch';

export function SwitchDemo() {
  return (
    <label className="flex items-center gap-2 text-paragraph-sm text-text-strong-950">
      <Switch.Root />
      Weekly digest
    </label>
  );
}`;
