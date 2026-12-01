import { RiLayoutGridLine, RiSettings2Line, RiDashboardLine } from '@remixicon/react';

import * as Tabs from '@/components/ui/v2/tabs';

export default function TabsDemo() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List aria-label="Project">
        <Tabs.Tab value="overview">
          <Tabs.Icon>
            <RiLayoutGridLine />
          </Tabs.Icon>
          Overview
        </Tabs.Tab>
        <Tabs.Tab value="dashboard">
          <Tabs.Icon>
            <RiDashboardLine />
          </Tabs.Icon>
          Dashboard
        </Tabs.Tab>
        <Tabs.Tab value="settings">
          <Tabs.Icon>
            <RiSettings2Line />
          </Tabs.Icon>
          Settings
        </Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Panel value="overview">Usage, members, and recent activity.</Tabs.Panel>
      <Tabs.Panel value="dashboard">Charts for the last 30 days.</Tabs.Panel>
      <Tabs.Panel value="settings">Name, visibility, and notifications.</Tabs.Panel>
    </Tabs.Root>
  );
}

export const code = `import { RiDashboardLine, RiLayoutGridLine, RiSettings2Line } from '@remixicon/react';

import * as Tabs from '@/components/ui/v2/tabs';

export function TabsDemo() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List aria-label="Project">
        <Tabs.Tab value="overview">
          <Tabs.Icon>
            <RiLayoutGridLine />
          </Tabs.Icon>
          Overview
        </Tabs.Tab>
        <Tabs.Tab value="dashboard">
          <Tabs.Icon>
            <RiDashboardLine />
          </Tabs.Icon>
          Dashboard
        </Tabs.Tab>
        <Tabs.Tab value="settings">
          <Tabs.Icon>
            <RiSettings2Line />
          </Tabs.Icon>
          Settings
        </Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Panel value="overview">Usage, members, and recent activity.</Tabs.Panel>
      <Tabs.Panel value="dashboard">Charts for the last 30 days.</Tabs.Panel>
      <Tabs.Panel value="settings">Name, visibility, and notifications.</Tabs.Panel>
    </Tabs.Root>
  );
}`;
