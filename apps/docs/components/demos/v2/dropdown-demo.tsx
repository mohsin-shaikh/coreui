import * as Dropdown from '@/components/ui/v2/dropdown';

const actions = [
  { value: 'activity', label: 'Activity' },
  { value: 'integrations', label: 'Integrations' },
  { value: 'settings', label: 'Settings' },
];

export default function DropdownDemo() {
  return (
    <Dropdown.Root>
      <Dropdown.Trigger>Open Dropdown</Dropdown.Trigger>
      <Dropdown.Content>
        {actions.map((action) => (
          <Dropdown.Item key={action.value} value={action.value}>
            {action.label}
          </Dropdown.Item>
        ))}
      </Dropdown.Content>
    </Dropdown.Root>
  );
}

export const code = `import * as Dropdown from '@/components/ui/v2/dropdown';

const actions = [
  { value: 'activity', label: 'Activity' },
  { value: 'integrations', label: 'Integrations' },
  { value: 'settings', label: 'Settings' },
];

export function DropdownDemo() {
  return (
    <Dropdown.Root>
      <Dropdown.Trigger>Open Dropdown</Dropdown.Trigger>
      <Dropdown.Content>
        {actions.map((action) => (
          <Dropdown.Item key={action.value} value={action.value}>
            {action.label}
          </Dropdown.Item>
        ))}
      </Dropdown.Content>
    </Dropdown.Root>
  );
}`;
