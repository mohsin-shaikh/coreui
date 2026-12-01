import { RiCheckboxCircleFill } from '@remixicon/react';

import * as Dialog from '@/components/ui/v2/dialog';

export default function DialogWithHeaderDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Content>
        <div className="flex items-start gap-3.5 p-5">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-success-lighter">
            <RiCheckboxCircleFill className="size-6 text-success-base" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <Dialog.Title>Payment received</Dialog.Title>
            <Dialog.Description>Your payment went through. Premium features are unlocked.</Dialog.Description>
          </div>
        </div>
        <div className="flex gap-3 border-t border-stroke-soft-200 px-5 py-4">
          <Dialog.Close className="flex-1">Close</Dialog.Close>
          <Dialog.Close variant="primary" mode="filled" className="flex-1">
            View receipt
          </Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export const code = `import { RiCheckboxCircleFill } from '@remixicon/react';

import * as Dialog from '@/components/ui/v2/dialog';

export function DialogWithHeaderDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Content>
        <div className="flex items-start gap-3.5 p-5">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-success-lighter">
            <RiCheckboxCircleFill className="size-6 text-success-base" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <Dialog.Title>Payment received</Dialog.Title>
            <Dialog.Description>Your payment went through. Premium features are unlocked.</Dialog.Description>
          </div>
        </div>
        <div className="flex gap-3 border-t border-stroke-soft-200 px-5 py-4">
          <Dialog.Close className="flex-1">Close</Dialog.Close>
          <Dialog.Close variant="primary" mode="filled" className="flex-1">
            View receipt
          </Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}`;
