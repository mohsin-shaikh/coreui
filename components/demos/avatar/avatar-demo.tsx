import * as Avatar from '@/components/ui/avatar';
import { assetPath } from '@/lib/shared';

export default function AvatarDemo() {
  return (
    <Avatar.Root size='80'>
      <Avatar.Image
        src={assetPath('/images/avatar/illustration/matthew.png')}
      />
    </Avatar.Root>
  );
}

export const code = `import * as Avatar from '@/components/ui/avatar';

export default function AvatarDemo() {
  return (
    <Avatar.Root size='80'>
      <Avatar.Image src='/images/avatar/illustration/matthew.png' />
    </Avatar.Root>
  );
}
`;
