import * as Autocomplete from '@/components/ui/v2/autocomplete';
import * as Field from '@/components/ui/v2/field';

const cities = [
  { type: 'group' as const, label: 'Europe', items: ['Amsterdam', 'Berlin', 'Lisbon'] },
  { type: 'group' as const, label: 'Asia', items: ['Seoul', 'Singapore', 'Tokyo'] },
];

export default function AutocompleteFromDataDemo() {
  return (
    <Field.Root className="w-full max-w-sm">
      <Field.Label>City</Field.Label>
      <Autocomplete.Root>
        <Autocomplete.InputGroup>
          <Autocomplete.Input placeholder="Search for a city" />
          <Autocomplete.Trigger aria-label="Show cities" />
        </Autocomplete.InputGroup>
        <Autocomplete.Content>
          <Autocomplete.Empty>No cities found.</Autocomplete.Empty>
          <Autocomplete.List>
            <Autocomplete.Items items={cities} />
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Root>
    </Field.Root>
  );
}

export const code = `import * as Autocomplete from '@/components/ui/v2/autocomplete';
import * as Field from '@/components/ui/v2/field';

const cities = [
  { type: 'group' as const, label: 'Europe', items: ['Amsterdam', 'Berlin', 'Lisbon'] },
  { type: 'group' as const, label: 'Asia', items: ['Seoul', 'Singapore', 'Tokyo'] },
];

export function AutocompleteFromDataDemo() {
  return (
    <Field.Root className="w-full max-w-sm">
      <Field.Label>City</Field.Label>
      <Autocomplete.Root>
        <Autocomplete.InputGroup>
          <Autocomplete.Input placeholder="Search for a city" />
          <Autocomplete.Trigger aria-label="Show cities" />
        </Autocomplete.InputGroup>
        <Autocomplete.Content>
          <Autocomplete.Empty>No cities found.</Autocomplete.Empty>
          <Autocomplete.List>
            <Autocomplete.Items items={cities} />
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Root>
    </Field.Root>
  );
}`;
