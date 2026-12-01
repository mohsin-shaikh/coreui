import * as Avatar from '@/components/ui/v2/avatar';

const people = [
  { name: 'Ada Lovelace', initials: 'AL', color: 'blue' },
  { name: 'Grace Hopper', initials: 'GH', color: 'purple' },
  { name: 'Alan Turing', initials: 'AT', color: 'yellow' },
] as const;

export default function AvatarTextContentDemo() {
  return (
    <>
      {people.map((person) => (
        <Avatar.Root key={person.name} size="56" color={person.color} role="img" aria-label={person.name}>
          <Avatar.Fallback aria-hidden="true">{person.initials}</Avatar.Fallback>
        </Avatar.Root>
      ))}
    </>
  );
}

export const code = `import * as Avatar from '@/components/ui/v2/avatar';

const people = [
  { name: 'Ada Lovelace', initials: 'AL', color: 'blue' },
  { name: 'Grace Hopper', initials: 'GH', color: 'purple' },
  { name: 'Alan Turing', initials: 'AT', color: 'yellow' },
] as const;

export function AvatarTextContentDemo() {
  return (
    <>
      {people.map((person) => (
        <Avatar.Root key={person.name} size="56" color={person.color} role="img" aria-label={person.name}>
          <Avatar.Fallback aria-hidden="true">{person.initials}</Avatar.Fallback>
        </Avatar.Root>
      ))}
    </>
  );
}`;
