import * as ScrollArea from '@/components/ui/v2/scroll-area';

const tokens = ['Color', 'Typography', 'Spacing', 'Radius', 'Shadow', 'Motion'];

export default function ScrollAreaHorizontalDemo() {
  return (
    <ScrollArea.Root type="auto" className="w-full max-w-md bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200">
      <ScrollArea.Viewport role="region" aria-label="Design tokens">
        <ScrollArea.Content className="p-4 pb-5">
          <ul className="flex w-max gap-3">
            {tokens.map((token) => (
              <li key={token} className="flex h-24 w-36 shrink-0 items-center justify-center rounded-10 bg-bg-weak-50 text-label-sm text-text-sub-600">
                {token}
              </li>
            ))}
          </ul>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="horizontal">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}

export const code = `import * as ScrollArea from '@/components/ui/v2/scroll-area';

const tokens = ['Color', 'Typography', 'Spacing', 'Radius', 'Shadow', 'Motion'];

export function ScrollAreaHorizontalDemo() {
  return (
    <ScrollArea.Root type="auto" className="w-full max-w-md bg-bg-white-0 ring-1 ring-inset ring-stroke-soft-200">
      <ScrollArea.Viewport role="region" aria-label="Design tokens">
        <ScrollArea.Content className="p-4 pb-5">
          <ul className="flex w-max gap-3">
            {tokens.map((token) => (
              <li key={token} className="flex h-24 w-36 shrink-0 items-center justify-center rounded-10 bg-bg-weak-50 text-label-sm text-text-sub-600">
                {token}
              </li>
            ))}
          </ul>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="horizontal">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}`;
