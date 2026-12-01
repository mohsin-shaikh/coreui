import * as Dropdown from '@/components/ui/v2/dropdown';

export default function DropdownFromDataDemo() {
  return (
    <Dropdown.Root>
      <Dropdown.Trigger>View</Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Items
          items={[
            { type: 'checkbox', value: 'sidebar', label: 'Show sidebar', defaultChecked: true },
            { type: 'checkbox', value: 'minimap', label: 'Show minimap' },
            { type: 'separator' },
            {
              type: 'radio-group',
              name: 'density',
              label: 'Density',
              defaultValue: 'comfortable',
              items: [
                { value: 'comfortable', label: 'Comfortable' },
                { value: 'compact', label: 'Compact' },
              ],
            },
            { type: 'separator' },
            { type: 'submenu', label: 'Zoom', items: ['Zoom in', 'Zoom out', 'Reset zoom'] },
          ]}
        />
      </Dropdown.Content>
    </Dropdown.Root>
  );
}

export const code = `import * as Dropdown from '@/components/ui/v2/dropdown';

export function DropdownFromDataDemo() {
  return (
    <Dropdown.Root>
      <Dropdown.Trigger>View</Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Items
          items={[
            { type: 'checkbox', value: 'sidebar', label: 'Show sidebar', defaultChecked: true },
            { type: 'checkbox', value: 'minimap', label: 'Show minimap' },
            { type: 'separator' },
            {
              type: 'radio-group',
              name: 'density',
              label: 'Density',
              defaultValue: 'comfortable',
              items: [
                { value: 'comfortable', label: 'Comfortable' },
                { value: 'compact', label: 'Compact' },
              ],
            },
            { type: 'separator' },
            { type: 'submenu', label: 'Zoom', items: ['Zoom in', 'Zoom out', 'Reset zoom'] },
          ]}
        />
      </Dropdown.Content>
    </Dropdown.Root>
  );
}`;
