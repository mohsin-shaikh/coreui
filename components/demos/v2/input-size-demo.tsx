import * as Input from '@/components/ui/v2/input';

const sizes = ['medium', 'small', 'xsmall'] as const;

export default function InputSizeDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {sizes.map((size) => (
        <Input.Root key={size} size={size}>
          <Input.Control aria-label={`Search, ${size}`} placeholder={size} />
        </Input.Root>
      ))}
    </div>
  );
}

export const code = `import * as Input from '@/components/ui/v2/input';

const sizes = ['medium', 'small', 'xsmall'] as const;

export function InputSizeDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {sizes.map((size) => (
        <Input.Root key={size} size={size}>
          <Input.Control aria-label={\`Search, \${size}\`} placeholder={size} />
        </Input.Root>
      ))}
    </div>
  );
}`;
