import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

import { docsPageLinks, v2ComponentPages } from '@/lib/docs-page-links';

function mdxPages(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) return mdxPages(join(dir, entry.name));
    return entry.name.endsWith('.mdx') ? [entry.name.slice(0, -4)] : [];
  });
}

test('every v2 component page links to its ui-sdk docs', () => {
  const pages = mdxPages(join(process.cwd(), 'content/docs/v2/ui')).sort();

  expect([...v2ComponentPages].sort()).toEqual(pages);
  for (const page of pages) {
    const [link] = docsPageLinks[`/docs/v2/ui/${page}`] ?? [];
    expect(link?.label, page).toBe('@ui-sdk/react');
    expect(link?.href, page).toMatch(/^https:\/\/ui-sdk\.dev\/docs\/components\/[a-z-]+$/);
  }
});
