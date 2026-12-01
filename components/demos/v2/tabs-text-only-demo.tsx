import * as Tabs from '@/components/ui/v2/tabs';

export default function TabsTextOnlyDemo() {
  return (
    <Tabs.Root defaultValue="activity" className="w-full max-w-sm">
      <Tabs.List aria-label="Account">
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="billing">Billing</Tabs.Tab>
        <Tabs.Tab value="members">Members</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Panel value="activity">Recent sign-ins and changes.</Tabs.Panel>
      <Tabs.Panel value="billing">Invoices and payment methods.</Tabs.Panel>
      <Tabs.Panel value="members">People with access to this workspace.</Tabs.Panel>
    </Tabs.Root>
  );
}

export const code = `import * as Tabs from '@/components/ui/v2/tabs';

export function TabsTextOnlyDemo() {
  return (
    <Tabs.Root defaultValue="activity" className="w-full max-w-sm">
      <Tabs.List aria-label="Account">
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="billing">Billing</Tabs.Tab>
        <Tabs.Tab value="members">Members</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Panel value="activity">Recent sign-ins and changes.</Tabs.Panel>
      <Tabs.Panel value="billing">Invoices and payment methods.</Tabs.Panel>
      <Tabs.Panel value="members">People with access to this workspace.</Tabs.Panel>
    </Tabs.Root>
  );
}`;
