import NextLink from 'next/link';

import * as HoverCard from '@coreui/ui/hover-card';

const sides = ['top', 'right', 'bottom', 'left'] as const;

export default function HoverCardPositionDemo() {
  return (
    <>
      {sides.map((side) => (
        <HoverCard.Root key={side}>
          <HoverCard.Trigger render={<NextLink href="/docs/v2/introduction" />}>{side}</HoverCard.Trigger>
          <HoverCard.Content side={side}>
            <HoverCard.Arrow />
            <p className="text-paragraph-sm text-text-sub-600">Opens on the {side}.</p>
          </HoverCard.Content>
        </HoverCard.Root>
      ))}
    </>
  );
}

export const code = `import NextLink from 'next/link';

import * as HoverCard from '@coreui/ui/hover-card';

const sides = ['top', 'right', 'bottom', 'left'] as const;

export function HoverCardPositionDemo() {
  return (
    <>
      {sides.map((side) => (
        <HoverCard.Root key={side}>
          <HoverCard.Trigger render={<NextLink href="/docs/v2/introduction" />}>{side}</HoverCard.Trigger>
          <HoverCard.Content side={side}>
            <HoverCard.Arrow />
            <p className="text-paragraph-sm text-text-sub-600">Opens on the {side}.</p>
          </HoverCard.Content>
        </HoverCard.Root>
      ))}
    </>
  );
}`;
