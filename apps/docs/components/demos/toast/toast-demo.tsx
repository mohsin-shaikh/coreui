'use client';

import * as Button from '@coreui/ui-v1/button';
import * as AlertToast from '@coreui/ui-v1/toast-alert';
import { toast } from '@coreui/ui-v1/toast';

export default function ToastDemo() {
  return (
    <Button.Root
      variant="neutral"
      mode="stroke"
      onClick={() => {
        toast.custom((t) => (
          <AlertToast.Root
            t={t}
            status="success"
            message="Success! your operation was completed successfully"
          />
        ));
      }}
    >
      Render Toast
    </Button.Root>
  );
}

export const code = `'use client';

import * as Button from '@coreui/ui-v1/button';
import * as AlertToast from '@coreui/ui-v1/toast-alert';
import { toast } from '@coreui/ui-v1/toast';

export function ToastDemo() {
  return (
    <Button.Root
      variant='neutral'
      mode='stroke'
      onClick={() => {
        toast.custom((t) => (
          <AlertToast.Root
            t={t}
            status='success'
            message='Success! your operation was completed successfully'
          />
        ));
      }}
    >
      Render Toast
    </Button.Root>
  );
}`;
