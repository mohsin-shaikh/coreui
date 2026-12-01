import * as Textarea from '@/components/ui/v2/textarea';

export default function TextareaDemo() {
  return (
    <div className="mx-auto flex w-full max-w-96 flex-col gap-1">
      <label
        htmlFor="message"
        className="cursor-pointer text-label-sm text-text-strong-950"
      >
        Message
      </label>
      <Textarea.Root
        id="message"
        autoResize
        placeholder="Jot down your thoughts..."
      />
    </div>
  );
}

export const code = `import * as Textarea from '@/components/ui/v2/textarea';

export function TextareaDemo() {
  return (
    <div className="mx-auto flex w-full max-w-96 flex-col gap-1">
      <label
        htmlFor="message"
        className="cursor-pointer text-label-sm text-text-strong-950"
      >
        Message
      </label>
      <Textarea.Root
        id="message"
        autoResize
        placeholder="Jot down your thoughts..."
      />
    </div>
  );
}`;
