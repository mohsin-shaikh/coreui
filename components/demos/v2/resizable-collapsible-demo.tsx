import * as Resizable from '@/components/ui/v2/resizable';

export default function ResizableCollapsibleDemo() {
  return (
    <Resizable.Root aria-label="Workspace" className="h-56 w-full max-w-lg">
      <Resizable.Panel defaultSize={30} minSize={20} collapsible>
        <p className="p-4 text-label-sm text-text-strong-950">Sidebar</p>
      </Resizable.Panel>
      <Resizable.Handle aria-label="Resize sidebar" />
      <Resizable.Panel defaultSize={70}>
        <p className="p-4 text-label-sm text-text-strong-950">Content</p>
      </Resizable.Panel>
    </Resizable.Root>
  );
}

export const code = `import * as Resizable from '@/components/ui/v2/resizable';

export function ResizableCollapsibleDemo() {
  return (
    <Resizable.Root aria-label="Workspace" className="h-56 w-full max-w-lg">
      <Resizable.Panel defaultSize={30} minSize={20} collapsible>
        <p className="p-4 text-label-sm text-text-strong-950">Sidebar</p>
      </Resizable.Panel>
      <Resizable.Handle aria-label="Resize sidebar" />
      <Resizable.Panel defaultSize={70}>
        <p className="p-4 text-label-sm text-text-strong-950">Content</p>
      </Resizable.Panel>
    </Resizable.Root>
  );
}`;
