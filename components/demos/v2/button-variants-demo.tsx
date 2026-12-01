import * as Button from '@/components/ui/v2/button';

const variants = ['primary', 'neutral', 'error'] as const;
const modes = ['filled', 'stroke', 'lighter', 'ghost'] as const;
const sizes = ['medium', 'small', 'xsmall', 'xxsmall'] as const;

export default function ButtonVariantsDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {variants.flatMap((variant) =>
          modes.map((mode) => (
            <Button.Root key={`${variant}-${mode}`} variant={variant} mode={mode}>
              {`${variant[0].toUpperCase()}${variant.slice(1)} ${mode}`}
            </Button.Root>
          )),
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {sizes.map((size) => (
          <Button.Root key={size} size={size} variant="neutral" mode="stroke">
            {size}
          </Button.Root>
        ))}
        <Button.Root disabled>Disabled</Button.Root>
      </div>
    </div>
  );
}

export const code = `import * as Button from '@/components/ui/v2/button';

const variants = ['primary', 'neutral', 'error'] as const;
const modes = ['filled', 'stroke', 'lighter', 'ghost'] as const;
const sizes = ['medium', 'small', 'xsmall', 'xxsmall'] as const;

export function ButtonVariantsDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {variants.flatMap((variant) =>
          modes.map((mode) => (
            <Button.Root key={\`\${variant}-\${mode}\`} variant={variant} mode={mode}>
              {\`\${variant[0].toUpperCase()}\${variant.slice(1)} \${mode}\`}
            </Button.Root>
          )),
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {sizes.map((size) => (
          <Button.Root key={size} size={size} variant="neutral" mode="stroke">
            {size}
          </Button.Root>
        ))}
        <Button.Root disabled>Disabled</Button.Root>
      </div>
    </div>
  );
}`;
