import * as Button from '@/components/ui/v2/button';

export default function ButtonDisabledDemo() {
  return (
    <>
      <Button.Root disabled mode="filled">
        Disabled
      </Button.Root>
      <Button.Root disabled mode="stroke">
        Disabled
      </Button.Root>
      <Button.Root disabled mode="lighter">
        Disabled
      </Button.Root>
      <Button.Root disabled mode="ghost">
        Disabled
      </Button.Root>
    </>
  );
}

export const code = `import * as Button from '@/components/ui/v2/button';

export function ButtonDisabledDemo() {
  return (
    <>
      <Button.Root disabled mode="filled">
        Disabled
      </Button.Root>
      <Button.Root disabled mode="stroke">
        Disabled
      </Button.Root>
      <Button.Root disabled mode="lighter">
        Disabled
      </Button.Root>
      <Button.Root disabled mode="ghost">
        Disabled
      </Button.Root>
    </>
  );
}`;
