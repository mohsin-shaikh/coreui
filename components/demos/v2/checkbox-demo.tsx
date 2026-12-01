import * as Checkbox from '@/components/ui/v2/checkbox';

export default function CheckboxDemo() {
  return (
    <label className="flex items-center gap-2 text-paragraph-sm text-text-strong-950">
      <Checkbox.Root />
      Accept terms
    </label>
  );
}

export const code = `import * as Checkbox from '@/components/ui/v2/checkbox';

export function CheckboxDemo() {
  return (
    <label className="flex items-center gap-2 text-paragraph-sm text-text-strong-950">
      <Checkbox.Root />
      Accept terms
    </label>
  );
}`;
