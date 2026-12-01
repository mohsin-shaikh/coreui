import * as Collapsible from '@/components/ui/v2/collapsible';

export default function CollapsibleDisabledDemo() {
  return (
    <Collapsible.Root disabled className="w-full max-w-sm">
      <Collapsible.Trigger>
        Advanced settings
        <Collapsible.Arrow />
      </Collapsible.Trigger>
      <Collapsible.Panel>
        <p className="px-3.5 pb-3.5 text-paragraph-sm text-text-sub-600">Not available for this workspace.</p>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

export const code = `import * as Collapsible from '@/components/ui/v2/collapsible';

export function CollapsibleDisabledDemo() {
  return (
    <Collapsible.Root disabled className="w-full max-w-sm">
      <Collapsible.Trigger>
        Advanced settings
        <Collapsible.Arrow />
      </Collapsible.Trigger>
      <Collapsible.Panel>
        <p className="px-3.5 pb-3.5 text-paragraph-sm text-text-sub-600">Not available for this workspace.</p>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}`;
