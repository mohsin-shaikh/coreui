import * as Avatar from '@/components/ui/v2/avatar';
import { assetPath } from '@/lib/shared';

const sizes = ['80', '72', '64', '56', '48', '40', '32', '24', '20'] as const;

export default function AvatarSizeDemo() {
  return (
    <>
      {sizes.map((size) => (
        <Avatar.Root key={size} size={size} role="img" aria-label="Sophia Chen">
          <Avatar.Image src={assetPath('/images/avatar/photo/sophia.jpg')} alt="" />
          <Avatar.Fallback aria-hidden="true">SC</Avatar.Fallback>
        </Avatar.Root>
      ))}
    </>
  );
}

export const code = `import * as Avatar from '@/components/ui/v2/avatar';
import { assetPath } from '@/lib/shared';

const sizes = ['80', '72', '64', '56', '48', '40', '32', '24', '20'] as const;

export function AvatarSizeDemo() {
  return (
    <>
      {sizes.map((size) => (
        <Avatar.Root key={size} size={size} role="img" aria-label="Sophia Chen">
          <Avatar.Image src={assetPath('/images/avatar/photo/sophia.jpg')} alt="" />
          <Avatar.Fallback aria-hidden="true">SC</Avatar.Fallback>
        </Avatar.Root>
      ))}
    </>
  );
}`;
