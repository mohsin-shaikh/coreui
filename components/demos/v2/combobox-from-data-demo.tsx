import * as Combobox from '@/components/ui/v2/combobox';
import * as Field from '@/components/ui/v2/field';

const frameworks = [
  { value: 'next', label: 'Next.js' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'astro', label: 'Astro' },
  { value: 'sveltekit', label: 'SvelteKit' },
];

export default function ComboboxFromDataDemo() {
  return (
    <Field.Root className="w-full max-w-sm">
      <Field.Label>Framework</Field.Label>
      <Combobox.Root items={frameworks} defaultValue="next">
        <Combobox.InputGroup>
          <Combobox.Input placeholder="Search frameworks" />
          <Combobox.Clear aria-label="Clear framework" />
          <Combobox.Trigger aria-label="Show frameworks" />
        </Combobox.InputGroup>
        <Combobox.Content>
          <Combobox.Empty>No frameworks found.</Combobox.Empty>
          <Combobox.List>
            <Combobox.Items items={frameworks} />
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>
    </Field.Root>
  );
}

export const code = `import * as Combobox from '@/components/ui/v2/combobox';
import * as Field from '@/components/ui/v2/field';

const frameworks = [
  { value: 'next', label: 'Next.js' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'astro', label: 'Astro' },
  { value: 'sveltekit', label: 'SvelteKit' },
];

export function ComboboxFromDataDemo() {
  return (
    <Field.Root className="w-full max-w-sm">
      <Field.Label>Framework</Field.Label>
      <Combobox.Root items={frameworks} defaultValue="next">
        <Combobox.InputGroup>
          <Combobox.Input placeholder="Search frameworks" />
          <Combobox.Clear aria-label="Clear framework" />
          <Combobox.Trigger aria-label="Show frameworks" />
        </Combobox.InputGroup>
        <Combobox.Content>
          <Combobox.Empty>No frameworks found.</Combobox.Empty>
          <Combobox.List>
            <Combobox.Items items={frameworks} />
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>
    </Field.Root>
  );
}`;
