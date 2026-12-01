import * as Listbox from '@/components/ui/v2/listbox';

export default function ListboxDisabledDemo() {
  return (
    <Listbox.Root disabled defaultValue="design" aria-label="Workspace" className="w-full max-w-xs">
      <Listbox.Item value="personal">Personal workspace</Listbox.Item>
      <Listbox.Item value="design">Design team</Listbox.Item>
    </Listbox.Root>
  );
}

export const code = `import * as Listbox from '@/components/ui/v2/listbox';

export function ListboxDisabledDemo() {
  return (
    <Listbox.Root disabled defaultValue="design" aria-label="Workspace" className="w-full max-w-xs">
      <Listbox.Item value="personal">Personal workspace</Listbox.Item>
      <Listbox.Item value="design">Design team</Listbox.Item>
    </Listbox.Root>
  );
}`;
