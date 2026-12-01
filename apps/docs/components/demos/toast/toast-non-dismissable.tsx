'use client';

import * as Button from '@coreui/ui-v1/button';
import * as AlertToast from '@coreui/ui-v1/toast-alert';
import { toast } from '@coreui/ui-v1/toast';

export default function ToastNonDismissable() {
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
            dismissable={false}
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

export function ToastNonDismissable() {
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
            dismissable={false}
          />
        ));
      }}
    >
      Render Toast
    </Button.Root>
  );
}`;
