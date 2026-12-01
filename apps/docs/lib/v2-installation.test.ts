import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

import { getInstallInfo, packageName, parseInstallInfo } from '@/lib/v2-installation';

test('packageName keeps the scope and drops subpaths', () => {
  expect(packageName('@ui-sdk/react/select')).toBe('@ui-sdk/react');
  expect(packageName('@remixicon/react')).toBe('@remixicon/react');
  expect(packageName('date-fns/format')).toBe('date-fns');
  expect(packageName('@/utils/cn')).toBeNull();
  expect(packageName('@coreui/utils/cn')).toBeNull();
  expect(packageName('./button')).toBeNull();
});

test('parseInstallInfo lists UI SDK first and splits out v2 components', () => {
  const info = parseInstallInfo(`
    import { useState } from 'react';
    import { RiCloseLine } from '@remixicon/react';
    import { DatePicker } from '@ui-sdk/react/date-picker';
    import * as Calendar from './calendar';
    import { cn } from '@/utils/cn';
    export { createPreference } from '@ui-sdk/core';
  `);

  expect(info.packages).toEqual(['@ui-sdk/react', '@ui-sdk/core', '@remixicon/react']);
  expect(info.components).toEqual(['calendar']);
});

test('getInstallInfo follows nested v2 components', async () => {
  const files: Record<string, string> = {
    a: `import * as B from './b';`,
    b: `import { x } from 'pkg-b'; import * as C from './c';`,
    c: `import { y } from 'pkg-c'; import * as A from './a';`,
  };
  const info = await getInstallInfo('a', async (name) => files[name]);

  expect(info.components).toEqual(['c', 'b']);
  expect(info.packages).toEqual(['@ui-sdk/react', '@ui-sdk/core', 'pkg-b', 'pkg-c']);
});

test('every v2 component page uses the shared installation steps', () => {
  const root = join(process.cwd(), 'content/docs/v2/ui');
  const pages = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.mdx'));

  for (const page of pages) {
    const name = page.split('/').pop()!.slice(0, -4);
    const body = readFileSync(join(root, page), 'utf8');
    expect(body, page).toContain(`<V2Installation name="${name}" />`);
    expect(body, page).not.toContain('npm install');
  }
});

test('v2 components get tailwind-variants through @coreui/utils/v2/tv, never directly', () => {
  const dir = join(process.cwd(), 'node_modules/@coreui/ui/src');
  const files = readdirSync(dir).filter((file) => file.endsWith('.tsx') && !file.endsWith('.test.tsx'));

  for (const file of files) {
    const source = readFileSync(join(dir, file), 'utf8');
    expect(source, file).not.toMatch(/from ['"]tailwind-variants/);
  }
  expect(readFileSync(join(dir, 'button.tsx'), 'utf8')).toContain("from '@coreui/utils/v2/tv'");
});
