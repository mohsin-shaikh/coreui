import * as Avatar from '@coreui/ui-v1/avatar';

export default function AvatarPlaceholder() {
  return (
    <div className='flex gap-6'>
      <Avatar.Root />
      <Avatar.Root color='yellow' placeholderType='company' />
      <Avatar.Root color='purple' />
    </div>
  );
}

export const code = `import * as Avatar from '@coreui/ui-v1/avatar';

export function AvatarPlaceholder() {
  return (
    <div className='flex gap-6'>
      <Avatar.Root />
      <Avatar.Root color='yellow' placeholderType='company' />
      <Avatar.Root color='purple' />
    </div>
  );
}
`;
