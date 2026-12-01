import * as Listbox from '@/components/ui/v2/listbox';

const plans = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { type: 'separator' as const },
  { type: 'group' as const, label: 'Teams', items: [{ value: 'team', label: 'Team' }, { value: 'enterprise', label: 'Enterprise', disabled: true }] },
];

export default function ListboxFromDataDemo() {
  return (
    <Listbox.Root defaultValue="pro" aria-label="Plan" className="w-full max-w-xs">
      <Listbox.Items items={plans} />
    </Listbox.Root>
  );
}

export const code = `import * as Listbox from '@/components/ui/v2/listbox';

const plans = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { type: 'separator' as const },
  { type: 'group' as const, label: 'Teams', items: [{ value: 'team', label: 'Team' }, { value: 'enterprise', label: 'Enterprise', disabled: true }] },
];

export function ListboxFromDataDemo() {
  return (
    <Listbox.Root defaultValue="pro" aria-label="Plan" className="w-full max-w-xs">
      <Listbox.Items items={plans} />
    </Listbox.Root>
  );
}`;
