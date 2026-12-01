import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

import { getDataAttributes } from '@/components/data-attributes';
import { namespaceFor, parseDataAttributes, readWrapperParts } from '@/lib/ui-sdk-data-attributes';

const markdown = `## Styling

### SelectContent
\`[data-slot="not-this-one"]\`

## Data Attributes

\`SelectGroup\` has no state attributes.

### SelectTrigger
\`[data-slot="select-trigger"]\`

- \`data-open\`: Present while the list is open.
- \`data-side\` (\`top\`, \`bottom\`): Where the list ended up.
- \`data-disabled\`

## API Reference
`;

test('reads each part, its slot and its attributes from the Data Attributes section only', () => {
  expect(parseDataAttributes(markdown)).toEqual([
    {
      part: 'SelectTrigger',
      slot: 'select-trigger',
      attributes: [
        { name: 'data-open', values: [], description: 'Present while the list is open.' },
        { name: 'data-side', values: ['top', 'bottom'], description: 'Where the list ended up.' },
        { name: 'data-disabled', values: [], description: '' },
      ],
    },
  ]);
});

test('names ui-sdk parts by the wrapper export that renders them', () => {
  const source = `
import { Select as SelectRoot, SelectItem, SelectItemIndicator, SelectTrigger } from '@ui-sdk/react/select';
import { createAgent } from '@ui-sdk/react/agent';
function Root() { return <div><SelectRoot /></div>; }
function Trigger() { return <SelectTrigger />; }
function Item() { return <SelectItem><SelectItemIndicator /></SelectItem>; }
function Hidden() { return <SelectTrigger />; }
export { Root, Trigger, Item };
export { SelectValue as Value } from '@ui-sdk/react/select';
`;
  const { entries, names } = readWrapperParts(source, namespaceFor('components/ui/v2/select.tsx'));

  expect(entries).toEqual(['select']);
  expect(names.get('Select')).toEqual({ name: 'Select.Root' });
  expect(names.get('SelectTrigger')).toEqual({ name: 'Select.Trigger' });
  expect(names.get('SelectItemIndicator')).toEqual({ name: 'SelectItemIndicator', renderedInside: 'Select.Item' });
  expect(names.get('SelectValue')).toEqual({ name: 'Select.Value' });
  expect(namespaceFor('segmented-control.tsx')).toBe('SegmentedControl');
});

function mdxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? mdxFiles(join(dir, entry.name)) : entry.name.endsWith('.mdx') ? [join(dir, entry.name)] : [],
  );
}

test('every v2 page with a data attributes section has attributes to show', async () => {
  const pages = mdxFiles(join(process.cwd(), 'content/docs/v2/ui'));
  const without: string[] = [];

  for (const page of pages) {
    const src = /<DataAttributes src="([^"]+)"/.exec(readFileSync(page, 'utf8'))?.[1];
    if (!src) {
      without.push(page.replace(/^.*\//, ''));
      continue;
    }
    const parts = await getDataAttributes(src);
    expect(parts.length, src).toBeGreaterThan(0);
    for (const part of parts) expect(part.attributes.length, `${src} ${part.part}`).toBeGreaterThan(0);
  }

  expect(without.sort()).toEqual(['label.mdx', 'meter.mdx', 'preferences.mdx']);
});
