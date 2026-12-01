import * as Avatar from '@/components/ui/v2/avatar';

const colors = ['gray', 'yellow', 'blue', 'sky', 'purple', 'red'] as const;

export default function AvatarColorDemo() {
  return (
    <>
      {colors.map((color) => (
        <Avatar.Root key={color} size="48" color={color} role="img" aria-label={`Avatar, ${color}`}>
          <Avatar.Fallback aria-hidden="true">JD</Avatar.Fallback>
        </Avatar.Root>
      ))}
    </>
  );
}

export const code = `import * as Avatar from '@/components/ui/v2/avatar';

const colors = ['gray', 'yellow', 'blue', 'sky', 'purple', 'red'] as const;

export function AvatarColorDemo() {
  return (
    <>
      {colors.map((color) => (
        <Avatar.Root key={color} size="48" color={color} role="img" aria-label={\`Avatar, \${color}\`}>
          <Avatar.Fallback aria-hidden="true">JD</Avatar.Fallback>
        </Avatar.Root>
      ))}
    </>
  );
}`;
