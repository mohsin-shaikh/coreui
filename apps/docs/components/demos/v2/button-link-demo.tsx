import Link from 'next/link';

import * as Button from '@/components/ui/v2/button';

export default function ButtonLinkDemo() {
  return (
    <Button.Root render={<Link href="#" />} variant="neutral" mode="stroke">
      As link
    </Button.Root>
  );
}

export const code = `import Link from 'next/link';

import * as Button from '@/components/ui/v2/button';

export function ButtonLinkDemo() {
  return (
    <Button.Root render={<Link href="#" />} variant="neutral" mode="stroke">
      As link
    </Button.Root>
  );
}`;
