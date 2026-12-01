import * as AlertDialog from '@/components/ui/v2/alert-dialog';

export default function AlertDialogDestructiveDemo() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger variant="error" mode="stroke">
        Delete project
      </AlertDialog.Trigger>
      <AlertDialog.Backdrop />
      <AlertDialog.Content>
        <div className="space-y-2 p-5">
          <AlertDialog.Title>Delete this project?</AlertDialog.Title>
          <AlertDialog.Description>Its files and history are removed for everyone. This can't be undone.</AlertDialog.Description>
        </div>
        <div className="flex justify-end gap-3 border-t border-stroke-soft-200 px-5 py-4">
          <AlertDialog.Close value="cancel">Cancel</AlertDialog.Close>
          <AlertDialog.Close value="confirm" variant="error" mode="filled">
            Delete project
          </AlertDialog.Close>
        </div>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}

export const code = `import * as AlertDialog from '@/components/ui/v2/alert-dialog';

export function AlertDialogDestructiveDemo() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger variant="error" mode="stroke">
        Delete project
      </AlertDialog.Trigger>
      <AlertDialog.Backdrop />
      <AlertDialog.Content>
        <div className="space-y-2 p-5">
          <AlertDialog.Title>Delete this project?</AlertDialog.Title>
          <AlertDialog.Description>Its files and history are removed for everyone. This can't be undone.</AlertDialog.Description>
        </div>
        <div className="flex justify-end gap-3 border-t border-stroke-soft-200 px-5 py-4">
          <AlertDialog.Close value="cancel">Cancel</AlertDialog.Close>
          <AlertDialog.Close value="confirm" variant="error" mode="filled">
            Delete project
          </AlertDialog.Close>
        </div>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}`;
