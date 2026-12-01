import * as Button from '@coreui/ui/button';

export default function ButtonFullWidthDemo() {
  return (
    <div className="w-full max-w-sm">
      <Button.Root className="w-full" variant="neutral" mode="stroke">
        Learn More
      </Button.Root>
    </div>
  );
}

export const code = `import * as Button from '@coreui/ui/button';

export function ButtonFullWidthDemo() {
  return (
    <div className="w-full max-w-sm">
      <Button.Root className="w-full" variant="neutral" mode="stroke">
        Learn More
      </Button.Root>
    </div>
  );
}`;
