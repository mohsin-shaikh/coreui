import * as Drawer from '@/components/ui/v2/drawer';

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function DrawerDemo() {
  return (
    <Drawer.Root side="end">
      <Drawer.Trigger>Open Drawer</Drawer.Trigger>
      <Drawer.Backdrop />
      <Drawer.Content>
        <div className="flex items-center gap-3 border-b border-stroke-soft-200 p-5">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <Drawer.Title>Drawer Title</Drawer.Title>
            <Drawer.Description>Review the details before you continue.</Drawer.Description>
          </div>
          <Drawer.Close
            aria-label="Close"
            className="size-8 shrink-0 px-0 shadow-none ring-0"
          >
            <CloseIcon />
          </Drawer.Close>
        </div>
        <div className="flex flex-1 items-center justify-center p-5 text-center text-paragraph-sm text-text-sub-600">
          Drawer Body Content
        </div>
        <div className="border-t border-stroke-soft-200 p-5">
          <Drawer.Close className="w-full">Done</Drawer.Close>
        </div>
      </Drawer.Content>
    </Drawer.Root>
  );
}

export const code = `import * as Drawer from '@/components/ui/v2/drawer';

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function DrawerDemo() {
  return (
    <Drawer.Root side="end">
      <Drawer.Trigger>Open Drawer</Drawer.Trigger>
      <Drawer.Backdrop />
      <Drawer.Content>
        <div className="flex items-center gap-3 border-b border-stroke-soft-200 p-5">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <Drawer.Title>Drawer Title</Drawer.Title>
            <Drawer.Description>Review the details before you continue.</Drawer.Description>
          </div>
          <Drawer.Close
            aria-label="Close"
            className="size-8 shrink-0 px-0 shadow-none ring-0"
          >
            <CloseIcon />
          </Drawer.Close>
        </div>
        <div className="flex flex-1 items-center justify-center p-5 text-center text-paragraph-sm text-text-sub-600">
          Drawer Body Content
        </div>
        <div className="border-t border-stroke-soft-200 p-5">
          <Drawer.Close className="w-full">Done</Drawer.Close>
        </div>
      </Drawer.Content>
    </Drawer.Root>
  );
}`;
