import * as Button from '@/components/ui/v2/button';

export default function ButtonDemo() {
  return <Button.Root>Button</Button.Root>;
}

export const code = `import * as Button from '@/components/ui/v2/button';

export function ButtonDemo() {
  return <Button.Root>Button</Button.Root>;
}`;
