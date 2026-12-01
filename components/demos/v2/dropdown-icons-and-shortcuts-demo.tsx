import { RiDeleteBinLine, RiFileCopyLine, RiPencilLine } from '@remixicon/react';

import * as Dropdown from '@/components/ui/v2/dropdown';

export default function DropdownIconsAndShortcutsDemo() {
  return (
    <Dropdown.Root>
      <Dropdown.Trigger>Actions</Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Item value="rename" shortcut="mod+r">
          <Dropdown.ItemIcon>
            <RiPencilLine />
          </Dropdown.ItemIcon>
          Rename
        </Dropdown.Item>
        <Dropdown.Item value="duplicate" shortcut="mod+d">
          <Dropdown.ItemIcon>
            <RiFileCopyLine />
          </Dropdown.ItemIcon>
          Duplicate
        </Dropdown.Item>
        <Dropdown.Separator />
        <Dropdown.Item value="delete" destructive>
          <Dropdown.ItemIcon>
            <RiDeleteBinLine />
          </Dropdown.ItemIcon>
          Delete
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown.Root>
  );
}

export const code = `import { RiDeleteBinLine, RiFileCopyLine, RiPencilLine } from '@remixicon/react';

import * as Dropdown from '@/components/ui/v2/dropdown';

export function DropdownIconsAndShortcutsDemo() {
  return (
    <Dropdown.Root>
      <Dropdown.Trigger>Actions</Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Item value="rename" shortcut="mod+r">
          <Dropdown.ItemIcon>
            <RiPencilLine />
          </Dropdown.ItemIcon>
          Rename
        </Dropdown.Item>
        <Dropdown.Item value="duplicate" shortcut="mod+d">
          <Dropdown.ItemIcon>
            <RiFileCopyLine />
          </Dropdown.ItemIcon>
          Duplicate
        </Dropdown.Item>
        <Dropdown.Separator />
        <Dropdown.Item value="delete" destructive>
          <Dropdown.ItemIcon>
            <RiDeleteBinLine />
          </Dropdown.ItemIcon>
          Delete
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown.Root>
  );
}`;
