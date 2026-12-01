'use client';

import * as Button from '@coreui/ui-v1/button';
import { useNotification } from '@coreui/ui-v1/hooks/use-notification';

export default function NotificationDemo() {
  const { notification } = useNotification();

  return (
    <Button.Root
      variant="neutral"
      mode="stroke"
      onClick={() =>
        notification({
          title: 'Insert your alert title here!',
          description:
            'Insert the alert description here. It would look better as two lines of text.',
        })
      }
    >
      Notification
    </Button.Root>
  );
}

export const code = `'use client';

import * as Button from '@coreui/ui-v1/button';
import { useNotification } from '@coreui/ui-v1/hooks/use-notification';

export function NotificationDemo() {
  const { notification } = useNotification();

  return (
    <Button.Root
      variant='neutral'
      mode='stroke'
      onClick={() =>
        notification({
          title: 'Insert your alert title here!',
          description:
            'Insert the alert description here. It would look better as two lines of text.',
        })
      }
    >
      Notification
    </Button.Root>
  );
}`;
