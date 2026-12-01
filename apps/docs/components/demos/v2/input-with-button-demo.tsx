import * as Button from '@coreui/ui/button';
import * as Input from '@coreui/ui/input';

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

export const code = `import * as Button from '@coreui/ui/button';
import * as Input from '@coreui/ui/input';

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
