import * as Select from '@/components/ui/v2/select';

export default function SelectDisabledDemo() {
  return (
    <div className="w-full max-w-[300px]">
      <Select.Root disabled defaultValue="pro" items={[{ value: 'pro', label: 'Pro' }]}>
        <Select.Label>Plan</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="pro">Pro</Select.Item>
        </Select.Content>
      </Select.Root>
    </div>
  );
}

export const code = `import * as Select from '@/components/ui/v2/select';

export function SelectDisabledDemo() {
  return (
    <div className="w-full max-w-[300px]">
      <Select.Root disabled defaultValue="pro" items={[{ value: 'pro', label: 'Pro' }]}>
        <Select.Label>Plan</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="pro">Pro</Select.Item>
        </Select.Content>
      </Select.Root>
    </div>
  );
}`;
