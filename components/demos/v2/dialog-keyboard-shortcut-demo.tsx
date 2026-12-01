import * as Dialog from '@/components/ui/v2/dialog';

export default function DialogKeyboardShortcutDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger shortcut="mod+j">
        New contact
        <Dialog.Shortcut />
      </Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Content>
        <div className="flex flex-col gap-1 p-5">
          <Dialog.Title>New contact</Dialog.Title>
          <Dialog.Description>Add someone to your address book.</Dialog.Description>
        </div>
        <div className="border-t border-stroke-soft-200 px-5 py-4">
          <Dialog.Close className="w-full">Cancel</Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export const code = `import * as Dialog from '@/components/ui/v2/dialog';

export function DialogKeyboardShortcutDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger shortcut="mod+j">
        New contact
        <Dialog.Shortcut />
      </Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Content>
        <div className="flex flex-col gap-1 p-5">
          <Dialog.Title>New contact</Dialog.Title>
          <Dialog.Description>Add someone to your address book.</Dialog.Description>
        </div>
        <div className="border-t border-stroke-soft-200 px-5 py-4">
          <Dialog.Close className="w-full">Cancel</Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}`;
