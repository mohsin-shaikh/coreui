import { RiUserLine } from '@remixicon/react';

import * as Avatar from '@/components/ui/v2/avatar';

export default function AvatarPlaceholderDemo() {
  return (
    <>
      <Avatar.Root size="56" role="img" aria-label="Guest user">
        <Avatar.Fallback aria-hidden="true">
          <RiUserLine className="size-7" />
        </Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root size="56" color="sky" role="img" aria-label="Broken image">
        <Avatar.Image src="/missing.jpg" alt="" />
        <Avatar.Fallback aria-hidden="true">BI</Avatar.Fallback>
      </Avatar.Root>
    </>
  );
}

export const code = `import { RiUserLine } from '@remixicon/react';

import * as Avatar from '@/components/ui/v2/avatar';

export function AvatarPlaceholderDemo() {
  return (
    <>
      <Avatar.Root size="56" role="img" aria-label="Guest user">
        <Avatar.Fallback aria-hidden="true">
          <RiUserLine className="size-7" />
        </Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root size="56" color="sky" role="img" aria-label="Broken image">
        <Avatar.Image src="/missing.jpg" alt="" />
        <Avatar.Fallback aria-hidden="true">BI</Avatar.Fallback>
      </Avatar.Root>
    </>
  );
}`;
