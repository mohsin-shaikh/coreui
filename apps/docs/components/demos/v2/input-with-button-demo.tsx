import * as Button from '@/components/ui/v2/button';
import * as Input from '@/components/ui/v2/input';

export default function InputWithButtonDemo() {
  return (
    <form className="flex w-full max-w-sm gap-2" onSubmit={(event) => event.preventDefault()}>
      <Input.Root>
        <Input.Control type="email" aria-label="Email" placeholder="hello@zuupee.com" />
      </Input.Root>
      <Button.Root type="submit">Subscribe</Button.Root>
    </form>
  );
}

export const code = `import * as Button from '@/components/ui/v2/button';
import * as Input from '@/components/ui/v2/input';

export function InputWithButtonDemo() {
  return (
    <form className="flex w-full max-w-sm gap-2" onSubmit={(event) => event.preventDefault()}>
      <Input.Root>
        <Input.Control type="email" aria-label="Email" placeholder="hello@zuupee.com" />
      </Input.Root>
      <Button.Root type="submit">Subscribe</Button.Root>
    </form>
  );
}`;
