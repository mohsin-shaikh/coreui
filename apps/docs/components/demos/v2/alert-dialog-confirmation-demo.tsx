import * as AlertDialog from '@/components/ui/v2/alert-dialog';

export default function AlertDialogConfirmationDemo() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger>Publish changes</AlertDialog.Trigger>
      <AlertDialog.Backdrop />
      <AlertDialog.Content>
        <div className="space-y-2 p-5">
          <AlertDialog.Title>Publish to everyone?</AlertDialog.Title>
          <AlertDialog.Description>Your changes go live for all members of this workspace.</AlertDialog.Description>
        </div>
        <div className="flex justify-end gap-3 border-t border-stroke-soft-200 px-5 py-4">
          <AlertDialog.Close value="cancel">Not yet</AlertDialog.Close>
          <AlertDialog.Close value="confirm" variant="primary" mode="filled">
            Publish
          </AlertDialog.Close>
        </div>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}

export const code = `import * as AlertDialog from '@/components/ui/v2/alert-dialog';

export function AlertDialogConfirmationDemo() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger>Publish changes</AlertDialog.Trigger>
      <AlertDialog.Backdrop />
      <AlertDialog.Content>
        <div className="space-y-2 p-5">
          <AlertDialog.Title>Publish to everyone?</AlertDialog.Title>
          <AlertDialog.Description>Your changes go live for all members of this workspace.</AlertDialog.Description>
        </div>
        <div className="flex justify-end gap-3 border-t border-stroke-soft-200 px-5 py-4">
          <AlertDialog.Close value="cancel">Not yet</AlertDialog.Close>
          <AlertDialog.Close value="confirm" variant="primary" mode="filled">
            Publish
          </AlertDialog.Close>
        </div>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}`;
