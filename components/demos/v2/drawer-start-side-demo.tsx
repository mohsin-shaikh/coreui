import * as Drawer from '@/components/ui/v2/drawer';

export default function DrawerStartSideDemo() {
  return (
    <Drawer.Root side="start">
      <Drawer.Trigger>Open navigation</Drawer.Trigger>
      <Drawer.Backdrop />
      <Drawer.Content>
        <div className="border-b border-stroke-soft-200 p-5">
          <Drawer.Title>Navigation</Drawer.Title>
          <Drawer.Description>Jump to a section of your workspace.</Drawer.Description>
        </div>
        <nav aria-label="Workspace" className="flex flex-1 flex-col gap-1 p-3 text-label-sm text-text-sub-600">
          <a href="#" className="rounded-lg px-3 py-2 hover:bg-bg-weak-50">Projects</a>
          <a href="#" className="rounded-lg px-3 py-2 hover:bg-bg-weak-50">Members</a>
          <a href="#" className="rounded-lg px-3 py-2 hover:bg-bg-weak-50">Settings</a>
        </nav>
        <div className="border-t border-stroke-soft-200 p-5">
          <Drawer.Close className="w-full">Close</Drawer.Close>
        </div>
      </Drawer.Content>
    </Drawer.Root>
  );
}

export const code = `import * as Drawer from '@/components/ui/v2/drawer';

export function DrawerStartSideDemo() {
  return (
    <Drawer.Root side="start">
      <Drawer.Trigger>Open navigation</Drawer.Trigger>
      <Drawer.Backdrop />
      <Drawer.Content>
        <div className="border-b border-stroke-soft-200 p-5">
          <Drawer.Title>Navigation</Drawer.Title>
          <Drawer.Description>Jump to a section of your workspace.</Drawer.Description>
        </div>
        <nav aria-label="Workspace" className="flex flex-1 flex-col gap-1 p-3 text-label-sm text-text-sub-600">
          <a href="#" className="rounded-lg px-3 py-2 hover:bg-bg-weak-50">Projects</a>
          <a href="#" className="rounded-lg px-3 py-2 hover:bg-bg-weak-50">Members</a>
          <a href="#" className="rounded-lg px-3 py-2 hover:bg-bg-weak-50">Settings</a>
        </nav>
        <div className="border-t border-stroke-soft-200 p-5">
          <Drawer.Close className="w-full">Close</Drawer.Close>
        </div>
      </Drawer.Content>
    </Drawer.Root>
  );
}`;
