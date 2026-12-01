import * as Collapsible from '@/components/ui/v2/collapsible';

export default function CollapsibleDefaultOpenDemo() {
  return (
    <Collapsible.Root defaultOpen className="w-full max-w-sm">
      <Collapsible.Trigger>
        Shipping details
        <Collapsible.Arrow />
      </Collapsible.Trigger>
      <Collapsible.Panel>
        <p className="px-3.5 pb-3.5 text-paragraph-sm text-text-sub-600">Orders ship within two business days.</p>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

export const code = `import * as Collapsible from '@/components/ui/v2/collapsible';

export function CollapsibleDefaultOpenDemo() {
  return (
    <Collapsible.Root defaultOpen className="w-full max-w-sm">
      <Collapsible.Trigger>
        Shipping details
        <Collapsible.Arrow />
      </Collapsible.Trigger>
      <Collapsible.Panel>
        <p className="px-3.5 pb-3.5 text-paragraph-sm text-text-sub-600">Orders ship within two business days.</p>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}`;
