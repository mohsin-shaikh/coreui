import * as Select from '@/components/ui/v2/select';

const plans = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { type: 'separator' as const },
  {
    type: 'group' as const,
    label: 'Contact sales',
    items: [
      { value: 'enterprise', label: 'Enterprise' },
      { value: 'education', label: 'Education', disabled: true },
    ],
  },
];

export default function SelectFromDataDemo() {
  return (
    <div className="w-full max-w-[300px]">
      <Select.Root items={plans} placeholder="Choose a plan">
        <Select.Label>Plan</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Items items={plans} />
        </Select.Content>
      </Select.Root>
    </div>
  );
}

export const code = `import * as Select from '@/components/ui/v2/select';

const plans = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { type: 'separator' as const },
  {
    type: 'group' as const,
    label: 'Contact sales',
    items: [
      { value: 'enterprise', label: 'Enterprise' },
      { value: 'education', label: 'Education', disabled: true },
    ],
  },
];

export function SelectFromDataDemo() {
  return (
    <div className="w-full max-w-[300px]">
      <Select.Root items={plans} placeholder="Choose a plan">
        <Select.Label>Plan</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Items items={plans} />
        </Select.Content>
      </Select.Root>
    </div>
  );
}`;
