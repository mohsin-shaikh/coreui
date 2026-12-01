import * as Avatar from '@coreui/ui-v1/avatar';

export default function AvatarTextContent() {
  return (
    <div className='flex gap-6'>
      <Avatar.Root>EW</Avatar.Root>
      <Avatar.Root color='yellow'>EW</Avatar.Root>
      <Avatar.Root color='purple'>EW</Avatar.Root>
    </div>
  );
}

export const code = `import * as Avatar from '@coreui/ui-v1/avatar';

export function AvatarText() {
  return (
    <div className='flex gap-6'>
      <Avatar.Root>EW</Avatar.Root>
      <Avatar.Root color='yellow'>EW</Avatar.Root>
      <Avatar.Root color='purple'>EW</Avatar.Root>
    </div>
  );
}
`;
