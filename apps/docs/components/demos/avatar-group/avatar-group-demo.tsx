import * as Avatar from '@coreui/ui-v1/avatar';
import * as AvatarGroup from '@coreui/ui-v1/avatar-group';
import { AVATAR_IMAGES } from '@/components/demos/shared/avatar-images';

export default function AvatarGroupDemo() {
  return (
    <AvatarGroup.Root size="80">
      <Avatar.Root>
        <Avatar.Image src={AVATAR_IMAGES[0]} alt="" />
      </Avatar.Root>
      <Avatar.Root>
        <Avatar.Image src={AVATAR_IMAGES[1]} alt="" />
      </Avatar.Root>
      <Avatar.Root>
        <Avatar.Image src={AVATAR_IMAGES[2]} alt="" />
      </Avatar.Root>
      <AvatarGroup.Overflow>+9</AvatarGroup.Overflow>
    </AvatarGroup.Root>
  );
}

export const code = `import * as Avatar from '@coreui/ui-v1/avatar';
import * as AvatarGroup from '@coreui/ui-v1/avatar-group';
import { AVATAR_IMAGES } from '@/components/demos/shared/avatar-images';

export default function AvatarGroupDemo() {
  return (
    <AvatarGroup.Root size="80">
      <Avatar.Root>
        <Avatar.Image src={AVATAR_IMAGES[0]} alt="" />
      </Avatar.Root>
      <Avatar.Root>
        <Avatar.Image src={AVATAR_IMAGES[1]} alt="" />
      </Avatar.Root>
      <Avatar.Root>
        <Avatar.Image src={AVATAR_IMAGES[2]} alt="" />
      </Avatar.Root>
      <AvatarGroup.Overflow>+9</AvatarGroup.Overflow>
    </AvatarGroup.Root>
  );
}`;
