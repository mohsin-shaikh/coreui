'use client';

import { useState } from 'react';

import * as Combobox from '@/components/ui/v2/combobox';

const initialGroups = [
  { label: 'Work', items: ['Bug', 'Feature', 'Docs'] },
  { label: 'Status', items: ['Blocked', 'In review'] },
];

export default function ComboboxGroupsDemo() {
  const [groups, setGroups] = useState(initialGroups);
  const [value, setValue] = useState<string[]>(['Bug']);

  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Combobox.Root multiple value={value} onValueChange={setValue}>
        <Combobox.Label>Labels</Combobox.Label>
        <Combobox.InputGroup>
          <Combobox.Chips>
            <Combobox.Value>
              {(state) => (state.value as string[]).map((item, index) => (
                <Combobox.Chip key={item} value={item}>
                  <span className="truncate">{state.labels[index]}</span>
                  <Combobox.ChipRemove aria-label={'Remove ' + state.labels[index]} />
                </Combobox.Chip>
              ))}
            </Combobox.Value>
            <Combobox.Input className="h-7 min-w-24 flex-1 px-1" placeholder="Add or create a label" />
          </Combobox.Chips>
          <Combobox.Trigger aria-label="Show labels" />
        </Combobox.InputGroup>
        <Combobox.Content>
          <Combobox.List>
            <Combobox.SelectAll />
            {groups.map((group) => (
              <Combobox.Group key={group.label}>
                <Combobox.Separator />
                <Combobox.GroupLabel>{group.label}</Combobox.GroupLabel>
                {group.items.map((item) => (
                  <Combobox.Item key={item} value={item}>
                    <Combobox.ItemText>{item}</Combobox.ItemText>
                    <Combobox.ItemIndicator />
                  </Combobox.Item>
                ))}
              </Combobox.Group>
            ))}
            <Combobox.Create
              minLength={2}
              onCreate={(query) => {
                setGroups((list) => list.map((group, index) => (index === 0 ? { ...group, items: [...group.items, query] } : group)));
                setValue((list) => [...list, query]);
              }}
            />
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>
    </div>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Combobox from '@/components/ui/v2/combobox';

const initialGroups = [
  { label: 'Work', items: ['Bug', 'Feature', 'Docs'] },
  { label: 'Status', items: ['Blocked', 'In review'] },
];

export function ComboboxGroupsDemo() {
  const [groups, setGroups] = useState(initialGroups);
  const [value, setValue] = useState<string[]>(['Bug']);

  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Combobox.Root multiple value={value} onValueChange={setValue}>
        <Combobox.Label>Labels</Combobox.Label>
        <Combobox.InputGroup>
          <Combobox.Chips>
            <Combobox.Value>
              {(state) => (state.value as string[]).map((item, index) => (
                <Combobox.Chip key={item} value={item}>
                  <span className="truncate">{state.labels[index]}</span>
                  <Combobox.ChipRemove aria-label={'Remove ' + state.labels[index]} />
                </Combobox.Chip>
              ))}
            </Combobox.Value>
            <Combobox.Input className="h-7 min-w-24 flex-1 px-1" placeholder="Add or create a label" />
          </Combobox.Chips>
          <Combobox.Trigger aria-label="Show labels" />
        </Combobox.InputGroup>
        <Combobox.Content>
          <Combobox.List>
            <Combobox.SelectAll />
            {groups.map((group) => (
              <Combobox.Group key={group.label}>
                <Combobox.Separator />
                <Combobox.GroupLabel>{group.label}</Combobox.GroupLabel>
                {group.items.map((item) => (
                  <Combobox.Item key={item} value={item}>
                    <Combobox.ItemText>{item}</Combobox.ItemText>
                    <Combobox.ItemIndicator />
                  </Combobox.Item>
                ))}
              </Combobox.Group>
            ))}
            <Combobox.Create
              minLength={2}
              onCreate={(query) => {
                setGroups((list) => list.map((group, index) => (index === 0 ? { ...group, items: [...group.items, query] } : group)));
                setValue((list) => [...list, query]);
              }}
            />
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>
    </div>
  );
}`;
