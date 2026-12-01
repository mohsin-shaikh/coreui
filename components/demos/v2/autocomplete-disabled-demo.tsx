import * as Autocomplete from '@/components/ui/v2/autocomplete';
import * as Field from '@/components/ui/v2/field';

export default function AutocompleteDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>City</Field.Label>
      <Autocomplete.Root disabled defaultValue="London">
        <Autocomplete.InputGroup>
          <Autocomplete.Input />
          <Autocomplete.Trigger aria-label="Show cities" />
        </Autocomplete.InputGroup>
      </Autocomplete.Root>
    </Field.Root>
  );
}

export const code = `import * as Autocomplete from '@/components/ui/v2/autocomplete';
import * as Field from '@/components/ui/v2/field';

export function AutocompleteDisabledDemo() {
  return (
    <Field.Root disabled className="w-full max-w-sm">
      <Field.Label>City</Field.Label>
      <Autocomplete.Root disabled defaultValue="London">
        <Autocomplete.InputGroup>
          <Autocomplete.Input />
          <Autocomplete.Trigger aria-label="Show cities" />
        </Autocomplete.InputGroup>
      </Autocomplete.Root>
    </Field.Root>
  );
}`;
