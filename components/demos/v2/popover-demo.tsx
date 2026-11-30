import * as Popover from '@/components/ui/v2/popover';

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function PopoverDemo() {
  return (
    <Popover.Root>
      <Popover.Trigger>Open Popover</Popover.Trigger>
      <Popover.Content className="w-80">
        <Popover.Close aria-label="Close">
          <CloseIcon />
        </Popover.Close>
        <Popover.Title>Insert Popover</Popover.Title>
        <Popover.Description>
          Insert popover description here. It would look much better as three
          lines of text.
        </Popover.Description>
      </Popover.Content>
    </Popover.Root>
  );
}

export const code = `import * as Popover from '@/components/ui/v2/popover';

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M4 4L12 12M12 4L4 12"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function PopoverDemo() {
  return (
    <Popover.Root>
      <Popover.Trigger>Open Popover</Popover.Trigger>
      <Popover.Content className="w-80">
        <Popover.Close aria-label="Close">
          <CloseIcon />
        </Popover.Close>
        <Popover.Title>Insert Popover</Popover.Title>
        <Popover.Description>
          Insert popover description here. It would look much better as three
          lines of text.
        </Popover.Description>
      </Popover.Content>
    </Popover.Root>
  );
}`;
