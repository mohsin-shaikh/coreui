import * as Radio from '@/components/ui/v2/radio';

const speeds = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express' },
  { value: 'overnight', label: 'Overnight' },
];

export default function RadioDemo() {
  return (
    <Radio.Group defaultValue="standard" aria-label="Shipping speed">
      {speeds.map((speed) => (
        <label
          key={speed.value}
          className="flex items-center gap-2 text-paragraph-sm text-text-strong-950"
        >
          <Radio.Item value={speed.value} />
          {speed.label}
        </label>
      ))}
    </Radio.Group>
  );
}

export const code = `import * as Radio from '@/components/ui/v2/radio';

const speeds = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express' },
  { value: 'overnight', label: 'Overnight' },
];

export function RadioDemo() {
  return (
    <Radio.Group defaultValue="standard" aria-label="Shipping speed">
      {speeds.map((speed) => (
        <label
          key={speed.value}
          className="flex items-center gap-2 text-paragraph-sm text-text-strong-950"
        >
          <Radio.Item value={speed.value} />
          {speed.label}
        </label>
      ))}
    </Radio.Group>
  );
}`;
