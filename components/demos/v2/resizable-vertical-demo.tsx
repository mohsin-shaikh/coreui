import * as Resizable from '@/components/ui/v2/resizable';

export default function ResizableVerticalDemo() {
  return (
    <Resizable.Root orientation="vertical" aria-label="Editor and terminal" className="h-72 w-full max-w-md">
      <Resizable.Panel defaultSize={60} minSize={30}>
        <p className="p-4 text-label-sm text-text-strong-950">Editor</p>
      </Resizable.Panel>
      <Resizable.Handle aria-label="Resize terminal" />
      <Resizable.Panel defaultSize={40} minSize={20}>
        <p className="p-4 text-label-sm text-text-strong-950">Terminal</p>
      </Resizable.Panel>
    </Resizable.Root>
  );
}

export const code = `import * as Resizable from '@/components/ui/v2/resizable';

export function ResizableVerticalDemo() {
  return (
    <Resizable.Root orientation="vertical" aria-label="Editor and terminal" className="h-72 w-full max-w-md">
      <Resizable.Panel defaultSize={60} minSize={30}>
        <p className="p-4 text-label-sm text-text-strong-950">Editor</p>
      </Resizable.Panel>
      <Resizable.Handle aria-label="Resize terminal" />
      <Resizable.Panel defaultSize={40} minSize={20}>
        <p className="p-4 text-label-sm text-text-strong-950">Terminal</p>
      </Resizable.Panel>
    </Resizable.Root>
  );
}`;
