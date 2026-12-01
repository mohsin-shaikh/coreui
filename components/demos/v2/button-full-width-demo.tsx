import * as Button from '@/components/ui/v2/button';

export default function ButtonFullWidthDemo() {
  return (
    <div className="w-full max-w-sm">
      <Button.Root className="w-full" variant="neutral" mode="stroke">
        Learn More
      </Button.Root>
    </div>
  );
}

export const code = `import * as Button from '@/components/ui/v2/button';

export function ButtonFullWidthDemo() {
  return (
    <div className="w-full max-w-sm">
      <Button.Root className="w-full" variant="neutral" mode="stroke">
        Learn More
      </Button.Root>
    </div>
  );
}`;
