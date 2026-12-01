import * as Tabs from '@/components/ui/v2/tabs';

export default function TabsDisabledDemo() {
  return (
    <Tabs.Root defaultValue="overview" className="w-full max-w-sm">
      <Tabs.List aria-label="Project">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="reports" disabled>
          Reports
        </Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Panel value="overview">Usage, members, and recent activity.</Tabs.Panel>
      <Tabs.Panel value="reports">Reports unlock on the Team plan.</Tabs.Panel>
      <Tabs.Panel value="settings">Name, visibility, and notifications.</Tabs.Panel>
    </Tabs.Root>
  );
}

export const code = `import * as Tabs from '@/components/ui/v2/tabs';

export function TabsDisabledDemo() {
  return (
    <Tabs.Root defaultValue="overview" className="w-full max-w-sm">
      <Tabs.List aria-label="Project">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="reports" disabled>
          Reports
        </Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Panel value="overview">Usage, members, and recent activity.</Tabs.Panel>
      <Tabs.Panel value="reports">Reports unlock on the Team plan.</Tabs.Panel>
      <Tabs.Panel value="settings">Name, visibility, and notifications.</Tabs.Panel>
    </Tabs.Root>
  );
}`;
