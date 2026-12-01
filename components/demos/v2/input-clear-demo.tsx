import * as Input from '@/components/ui/v2/input';

export default function InputClearDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1">
      <label htmlFor="search-people" className="cursor-pointer text-label-sm text-text-strong-950">
        Search people
      </label>
      <Input.Root>
        <Input.Control id="search-people" type="search" defaultValue="Ines" placeholder="Name or email" />
        <Input.Clear aria-label="Clear search" />
      </Input.Root>
    </div>
  );
}

export const code = `import * as Input from '@/components/ui/v2/input';

export function InputClearDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-1">
      <label htmlFor="search-people" className="cursor-pointer text-label-sm text-text-strong-950">
        Search people
      </label>
      <Input.Root>
        <Input.Control id="search-people" type="search" defaultValue="Ines" placeholder="Name or email" />
        <Input.Clear aria-label="Clear search" />
      </Input.Root>
    </div>
  );
}`;
