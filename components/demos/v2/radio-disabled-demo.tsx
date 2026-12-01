import * as Radio from '@/components/ui/v2/radio';

export default function RadioDisabledDemo() {
  return (
    <Radio.Group defaultValue="b" disabled aria-label="Disabled options" className="flex gap-4">
      <Radio.Item value="a" aria-label="Option A" />
      <Radio.Item value="b" aria-label="Option B" />
    </Radio.Group>
  );
}

export const code = `import * as Radio from '@/components/ui/v2/radio';

export function RadioDisabledDemo() {
  return (
    <Radio.Group defaultValue="b" disabled aria-label="Disabled options" className="flex gap-4">
      <Radio.Item value="a" aria-label="Option A" />
      <Radio.Item value="b" aria-label="Option B" />
    </Radio.Group>
  );
}`;
