import { RiUserLine } from '@remixicon/react';

import * as Avatar from '@/components/ui/v2/avatar';
import { assetPath } from '@/lib/shared';

const sizes = ['80', '72', '64', '56', '48', '40', '32', '24', '20'] as const;

export default function AvatarDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="flex flex-wrap items-center justify-center gap-6">
        <Avatar.Root role="img" aria-label="Sophia Chen">
          <Avatar.Image src={assetPath('/images/avatar/photo/sophia.jpg')} alt="" />
          <Avatar.Fallback aria-hidden="true">SC</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root size="64" color="blue" role="img" aria-label="Ada Lovelace">
          <Avatar.Fallback aria-hidden="true">AL</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root size="48" role="img" aria-label="Guest user">
          <Avatar.Fallback aria-hidden="true">
            <RiUserLine className="size-6" />
          </Avatar.Fallback>
        </Avatar.Root>
      </div>
      <div className="flex flex-wrap items-end justify-center gap-4">
        {sizes.map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <Avatar.Root size={size} color="purple" role="img" aria-label={`Avatar at ${size} pixels`}>
              <Avatar.Fallback aria-hidden="true">JD</Avatar.Fallback>
            </Avatar.Root>
            <span className="text-paragraph-xs text-text-sub-600">{size}px</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export const code = `import { RiUserLine } from '@remixicon/react';

import * as Avatar from '@/components/ui/v2/avatar';

const sizes = ['80', '72', '64', '56', '48', '40', '32', '24', '20'] as const;

export function AvatarDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="flex flex-wrap items-center justify-center gap-6">
        <Avatar.Root role="img" aria-label="Sophia Chen">
          <Avatar.Image src="/images/avatar/photo/sophia.jpg" alt="" />
          <Avatar.Fallback aria-hidden="true">SC</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root size="64" color="blue" role="img" aria-label="Ada Lovelace">
          <Avatar.Fallback aria-hidden="true">AL</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root size="48" role="img" aria-label="Guest user">
          <Avatar.Fallback aria-hidden="true">
            <RiUserLine className="size-6" />
          </Avatar.Fallback>
        </Avatar.Root>
      </div>
      <div className="flex flex-wrap items-end justify-center gap-4">
        {sizes.map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <Avatar.Root size={size} color="purple" role="img" aria-label={\`Avatar at \${size} pixels\`}>
              <Avatar.Fallback aria-hidden="true">JD</Avatar.Fallback>
            </Avatar.Root>
            <span className="text-paragraph-xs text-text-sub-600">{size}px</span>
          </div>
        ))}
      </div>
    </div>
  );
}`;
