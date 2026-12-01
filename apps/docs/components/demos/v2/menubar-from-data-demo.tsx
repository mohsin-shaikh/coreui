import * as Menubar from '@/components/ui/v2/menubar';

export default function MenubarFromDataDemo() {
  return (
    <Menubar.Root aria-label="Editor">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Items items={['New', 'Open', { type: 'separator' }, { type: 'submenu', label: 'Export', items: ['PDF', 'Markdown'] }]} />
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Items
            items={[
              { type: 'checkbox', value: 'ruler', label: 'Show ruler' },
              { type: 'checkbox', value: 'word-count', label: 'Word count', defaultChecked: true },
            ]}
          />
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
  );
}

export const code = `import * as Menubar from '@/components/ui/v2/menubar';

export function MenubarFromDataDemo() {
  return (
    <Menubar.Root aria-label="Editor">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Items items={['New', 'Open', { type: 'separator' }, { type: 'submenu', label: 'Export', items: ['PDF', 'Markdown'] }]} />
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Items
            items={[
              { type: 'checkbox', value: 'ruler', label: 'Show ruler' },
              { type: 'checkbox', value: 'word-count', label: 'Word count', defaultChecked: true },
            ]}
          />
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
  );
}`;
