import * as Avatar from '@/components/ui/avatar';
import { assetPath } from '@/lib/shared';

export default function AvatarAsLink() {
  return (
    <Avatar.Root asChild>
      <a href='#'>
        <Avatar.Image src={assetPath('/images/avatar/photo/arthur.jpg')} />
      </a>
    </Avatar.Root>
  );
}

export const code = `import * as Avatar from '@/components/ui/avatar';

export function AvatarAsLink() {
  return (
    <Avatar.Root asChild>
      <a href='#'>
        <Avatar.Image src='/images/avatar/photo/arthur.jpg' />
      </a>
    </Avatar.Root>
  );
}
`;
