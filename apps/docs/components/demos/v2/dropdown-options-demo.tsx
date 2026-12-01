'use client';

import * as React from 'react';
import { RiDeleteBinLine, RiFileCopyLine, RiPencilLine, RiShareLine } from '@remixicon/react';

import * as Dropdown from '@/components/ui/v2/dropdown';

export default function DropdownOptionsDemo() {
  const [showGrid, setShowGrid] = React.useState(true);
  const [density, setDensity] = React.useState('comfortable');

  return (
    <Dropdown.Root>
      <Dropdown.Trigger>Options</Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Group>
          <Dropdown.GroupLabel>File</Dropdown.GroupLabel>
          <Dropdown.Item value="rename" shortcut="mod+r">
            <Dropdown.ItemIcon><RiPencilLine /></Dropdown.ItemIcon>
            Rename
          </Dropdown.Item>
          <Dropdown.Item value="duplicate" shortcut="mod+d">
            <Dropdown.ItemIcon><RiFileCopyLine /></Dropdown.ItemIcon>
            Duplicate
          </Dropdown.Item>
          <Dropdown.Sub>
            <Dropdown.SubTrigger>
              <Dropdown.ItemIcon><RiShareLine /></Dropdown.ItemIcon>
              Share
            </Dropdown.SubTrigger>
            <Dropdown.SubContent>
              <Dropdown.Item value="copy-link">Copy link</Dropdown.Item>
              <Dropdown.Item value="email">Email</Dropdown.Item>
            </Dropdown.SubContent>
          </Dropdown.Sub>
        </Dropdown.Group>
        <Dropdown.Separator />
        <Dropdown.Group>
          <Dropdown.GroupLabel>View</Dropdown.GroupLabel>
          <Dropdown.CheckboxItem value="show-grid" checked={showGrid} onCheckedChange={setShowGrid}>
            Show grid
          </Dropdown.CheckboxItem>
        </Dropdown.Group>
        <Dropdown.RadioGroup name="density" value={density} onValueChange={setDensity}>
          <Dropdown.GroupLabel>Density</Dropdown.GroupLabel>
          <Dropdown.RadioItem value="comfortable">Comfortable</Dropdown.RadioItem>
          <Dropdown.RadioItem value="compact">Compact</Dropdown.RadioItem>
        </Dropdown.RadioGroup>
        <Dropdown.Separator />
        <Dropdown.Item value="delete" destructive>
          <Dropdown.ItemIcon><RiDeleteBinLine /></Dropdown.ItemIcon>
          Delete
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown.Root>
  );
}

export const code = `'use client';

import * as React from 'react';
import { RiDeleteBinLine, RiFileCopyLine, RiPencilLine, RiShareLine } from '@remixicon/react';

import * as Dropdown from '@/components/ui/v2/dropdown';

export function DropdownOptionsDemo() {
  const [showGrid, setShowGrid] = React.useState(true);
  const [density, setDensity] = React.useState('comfortable');

  return (
    <Dropdown.Root>
      <Dropdown.Trigger>Options</Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Group>
          <Dropdown.GroupLabel>File</Dropdown.GroupLabel>
          <Dropdown.Item value="rename" shortcut="mod+r">
            <Dropdown.ItemIcon><RiPencilLine /></Dropdown.ItemIcon>
            Rename
          </Dropdown.Item>
          <Dropdown.Item value="duplicate" shortcut="mod+d">
            <Dropdown.ItemIcon><RiFileCopyLine /></Dropdown.ItemIcon>
            Duplicate
          </Dropdown.Item>
          <Dropdown.Sub>
            <Dropdown.SubTrigger>
              <Dropdown.ItemIcon><RiShareLine /></Dropdown.ItemIcon>
              Share
            </Dropdown.SubTrigger>
            <Dropdown.SubContent>
              <Dropdown.Item value="copy-link">Copy link</Dropdown.Item>
              <Dropdown.Item value="email">Email</Dropdown.Item>
            </Dropdown.SubContent>
          </Dropdown.Sub>
        </Dropdown.Group>
        <Dropdown.Separator />
        <Dropdown.Group>
          <Dropdown.GroupLabel>View</Dropdown.GroupLabel>
          <Dropdown.CheckboxItem value="show-grid" checked={showGrid} onCheckedChange={setShowGrid}>
            Show grid
          </Dropdown.CheckboxItem>
        </Dropdown.Group>
        <Dropdown.RadioGroup name="density" value={density} onValueChange={setDensity}>
          <Dropdown.GroupLabel>Density</Dropdown.GroupLabel>
          <Dropdown.RadioItem value="comfortable">Comfortable</Dropdown.RadioItem>
          <Dropdown.RadioItem value="compact">Compact</Dropdown.RadioItem>
        </Dropdown.RadioGroup>
        <Dropdown.Separator />
        <Dropdown.Item value="delete" destructive>
          <Dropdown.ItemIcon><RiDeleteBinLine /></Dropdown.ItemIcon>
          Delete
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown.Root>
  );
}`;
