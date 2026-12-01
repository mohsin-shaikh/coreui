import * as Dialog from '@/components/ui/v2/dialog';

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

export default function DialogDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Click to open</Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Content>
        <Dialog.Close
          aria-label="Close"
          className="absolute top-4 right-4 size-6 px-0 shadow-none ring-0"
        >
          <CloseIcon />
        </Dialog.Close>
        <div className="space-y-1 p-5 pr-14">
          <Dialog.Title>Payment Received</Dialog.Title>
          <Dialog.Description>
            Your payment has been successfully received. You have unlocked
            premium services now.
          </Dialog.Description>
        </div>
        <div className="border-t border-stroke-soft-200 px-5 py-4">
          <Dialog.Close className="w-full">Cancel</Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export const code = `import * as Dialog from '@/components/ui/v2/dialog';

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

export function DialogDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Click to open</Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Content>
        <Dialog.Close
          aria-label="Close"
          className="absolute top-4 right-4 size-6 px-0 shadow-none ring-0"
        >
          <CloseIcon />
        </Dialog.Close>
        <div className="space-y-1 p-5 pr-14">
          <Dialog.Title>Payment Received</Dialog.Title>
          <Dialog.Description>
            Your payment has been successfully received. You have unlocked
            premium services now.
          </Dialog.Description>
        </div>
        <div className="border-t border-stroke-soft-200 px-5 py-4">
          <Dialog.Close className="w-full">Cancel</Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}`;
