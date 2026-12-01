import * as Input from '@coreui/ui/input';

export default function InputDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1">
      <label
        htmlFor="email"
        className="cursor-pointer text-label-sm text-text-strong-950"
      >
        Email
      </label>
      <Input.Root>
        <Input.Control
          id="email"
          type="email"
          autoComplete="email"
          placeholder="hello@zuupee.com"
        />
      </Input.Root>
    </div>
  );
}

export const code = `import * as Input from '@coreui/ui/input';

export function InputDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1">
      <label
        htmlFor="email"
        className="cursor-pointer text-label-sm text-text-strong-950"
      >
        Email
      </label>
      <Input.Root>
        <Input.Control
          id="email"
          type="email"
          autoComplete="email"
          placeholder="hello@zuupee.com"
        />
      </Input.Root>
    </div>
  );
}`;
