import * as Command from '@/components/ui/v2/command';

export default function CommandInlineDemo() {
  return (
    <Command.Root aria-label="Quick actions" className="w-full max-w-sm">
      <Command.InputGroup>
        <Command.Input aria-label="Find an action" placeholder="Search actions" />
      </Command.InputGroup>
      <Command.List>
        <Command.Empty>No actions found.</Command.Empty>
        <Command.Group>
          <Command.GroupLabel>Projects</Command.GroupLabel>
          <Command.Item value="new-project">New project</Command.Item>
          <Command.Item value="import">Import project</Command.Item>
        </Command.Group>
        <Command.Separator />
        <Command.Group>
          <Command.GroupLabel>Account</Command.GroupLabel>
          <Command.Item value="profile">Edit profile</Command.Item>
          <Command.Item value="sign-out">Sign out</Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Root>
  );
}

export const code = `import * as Command from '@/components/ui/v2/command';

export function CommandInlineDemo() {
  return (
    <Command.Root aria-label="Quick actions" className="w-full max-w-sm">
      <Command.InputGroup>
        <Command.Input aria-label="Find an action" placeholder="Search actions" />
      </Command.InputGroup>
      <Command.List>
        <Command.Empty>No actions found.</Command.Empty>
        <Command.Group>
          <Command.GroupLabel>Projects</Command.GroupLabel>
          <Command.Item value="new-project">New project</Command.Item>
          <Command.Item value="import">Import project</Command.Item>
        </Command.Group>
        <Command.Separator />
        <Command.Group>
          <Command.GroupLabel>Account</Command.GroupLabel>
          <Command.Item value="profile">Edit profile</Command.Item>
          <Command.Item value="sign-out">Sign out</Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Root>
  );
}`;
