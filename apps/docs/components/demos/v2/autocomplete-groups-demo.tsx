'use client';

import * as Autocomplete from '@/components/ui/v2/autocomplete';

const groups = [
  { label: 'Europe', items: ['Amsterdam', 'Berlin', 'Lisbon', 'Paris'] },
  { label: 'Asia', items: ['Osaka', 'Seoul', 'Singapore', 'Tokyo'] },
];

export default function AutocompleteGroupsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Autocomplete.Root>
        <Autocomplete.Label>City</Autocomplete.Label>
        <Autocomplete.InputGroup>
          <Autocomplete.Input placeholder="Search for a city" />
          <Autocomplete.Clear aria-label="Clear city" />
          <Autocomplete.Trigger aria-label="Show cities" />
        </Autocomplete.InputGroup>
        <Autocomplete.Content>
          <Autocomplete.Status />
          <Autocomplete.Empty>No cities found.</Autocomplete.Empty>
          <Autocomplete.List>
            {groups.map((group, index) => (
              <Autocomplete.Group key={group.label}>
                {index > 0 && <Autocomplete.Separator />}
                <Autocomplete.GroupLabel>{group.label}</Autocomplete.GroupLabel>
                {group.items.map((city) => (
                  <Autocomplete.Item key={city} value={city}>
                    <Autocomplete.ItemText>{city}</Autocomplete.ItemText>
                  </Autocomplete.Item>
                ))}
              </Autocomplete.Group>
            ))}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Root>
    </div>
  );
}

export const code = `'use client';

import * as Autocomplete from '@/components/ui/v2/autocomplete';

const groups = [
  { label: 'Europe', items: ['Amsterdam', 'Berlin', 'Lisbon', 'Paris'] },
  { label: 'Asia', items: ['Osaka', 'Seoul', 'Singapore', 'Tokyo'] },
];

export function AutocompleteGroupsDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1.5">
      <Autocomplete.Root>
        <Autocomplete.Label>City</Autocomplete.Label>
        <Autocomplete.InputGroup>
          <Autocomplete.Input placeholder="Search for a city" />
          <Autocomplete.Clear aria-label="Clear city" />
          <Autocomplete.Trigger aria-label="Show cities" />
        </Autocomplete.InputGroup>
        <Autocomplete.Content>
          <Autocomplete.Status />
          <Autocomplete.Empty>No cities found.</Autocomplete.Empty>
          <Autocomplete.List>
            {groups.map((group, index) => (
              <Autocomplete.Group key={group.label}>
                {index > 0 && <Autocomplete.Separator />}
                <Autocomplete.GroupLabel>{group.label}</Autocomplete.GroupLabel>
                {group.items.map((city) => (
                  <Autocomplete.Item key={city} value={city}>
                    <Autocomplete.ItemText>{city}</Autocomplete.ItemText>
                  </Autocomplete.Item>
                ))}
              </Autocomplete.Group>
            ))}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Root>
    </div>
  );
}`;
