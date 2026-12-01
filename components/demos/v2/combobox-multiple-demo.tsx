import * as Combobox from '@/components/ui/v2/combobox';
import * as Field from '@/components/ui/v2/field';

const frameworks = [
  { value: 'next', label: 'Next.js' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'astro', label: 'Astro' },
  { value: 'sveltekit', label: 'SvelteKit' },
];

export default function ComboboxMultipleDemo() {
  return (
    <Field.Root className="w-full max-w-sm">
      <Field.Label>Frameworks</Field.Label>
      <Combobox.Root multiple items={frameworks} defaultValue={['next', 'astro']}>
        <Combobox.InputGroup>
          <Combobox.Chips>
            <Combobox.Value>
              {(state) =>
                (state.value as string[]).map((value, index) => (
                  <Combobox.Chip key={value} value={value}>
                    <span className="truncate">{state.labels[index]}</span>
                    <Combobox.ChipRemove aria-label={`Remove ${state.labels[index]}`} />
                  </Combobox.Chip>
                ))
              }
            </Combobox.Value>
            <Combobox.Input className="h-7 min-w-24 flex-1 px-1" placeholder="Add frameworks" />
          </Combobox.Chips>
          <Combobox.Trigger aria-label="Show frameworks" />
        </Combobox.InputGroup>
        <Combobox.Content>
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

export function ComboboxMultipleDemo() {
  return (
    <Field.Root className="w-full max-w-sm">
      <Field.Label>Frameworks</Field.Label>
      <Combobox.Root multiple items={frameworks} defaultValue={['next', 'astro']}>
        <Combobox.InputGroup>
          <Combobox.Chips>
            <Combobox.Value>
              {(state) =>
                (state.value as string[]).map((value, index) => (
                  <Combobox.Chip key={value} value={value}>
                    <span className="truncate">{state.labels[index]}</span>
                    <Combobox.ChipRemove aria-label={\`Remove \${state.labels[index]}\`} />
                  </Combobox.Chip>
                ))
              }
            </Combobox.Value>
            <Combobox.Input className="h-7 min-w-24 flex-1 px-1" placeholder="Add frameworks" />
          </Combobox.Chips>
          <Combobox.Trigger aria-label="Show frameworks" />
        </Combobox.InputGroup>
        <Combobox.Content>
          <Combobox.List>
            <Combobox.Items items={frameworks} />
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>
    </Field.Root>
  );
}`;
