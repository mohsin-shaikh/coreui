import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

import { Index } from '@/components/demos';
import { toProjectPath } from '@/lib/project-path';

test('toProjectPath drops the repo-only v2 folders', () => {
  expect(toProjectPath("import * as Button from '@/components/ui/v2/button';")).toBe(
    "import * as Button from '@/components/ui/button';",
  );
  expect(toProjectPath("import { tv } from '@/utils/v2/tv';")).toBe("import { tv } from '@/utils/tv';");
  expect(toProjectPath('components/ui/v2/date-picker.tsx')).toBe('components/ui/date-picker.tsx');
  expect(toProjectPath("import { cn } from '@/utils/cn';")).toBe("import { cn } from '@/utils/cn';");
  expect(toProjectPath("import { cn } from '@coreui/utils/cn';")).toBe("import { cn } from '@/utils/cn';");
  expect(toProjectPath("import { tv } from '@coreui/utils/v2/tv';")).toBe("import { tv } from '@/utils/tv';");
  expect(toProjectPath("import * as Button from '@coreui/ui/button';")).toBe("import * as Button from '@/components/ui/button';");
  expect(toProjectPath("import * as Button from '@coreui/ui-v1/button';")).toBe("import * as Button from '@/components/ui/button';");
  expect(toProjectPath("import { useNotification } from '@coreui/ui-v1/hooks/use-notification';")).toBe(
    "import { useNotification } from '@/hooks/use-notification';",
  );
  expect(toProjectPath("import { useTabObserver } from './hooks/use-tab-observer';")).toBe(
    "import { useTabObserver } from '@/hooks/use-tab-observer';",
  );
});

test('v2 docs pages never show a v2 import path', () => {
  const root = join(process.cwd(), 'content/docs/v2');
  const pages = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.mdx'));

  for (const page of pages) {
    // `src="…"` attributes read the repo's real files and are rewritten on display.
    const shown = readFileSync(join(root, page), 'utf8').replace(/src="[^"]*"/g, '');
    expect(shown, page).not.toMatch(/(components\/ui|utils)\/v2\/|@coreui\//);
  }
});

test('v2 demo code reads the same as in a project once displayed', () => {
  const v2Demos = Object.entries(Index).filter(([name]) => name.startsWith('v2-'));
  expect(v2Demos.length).toBeGreaterThan(50);

  for (const [name, demo] of v2Demos) {
    expect(toProjectPath(demo.code), name).not.toMatch(/(components\/ui|utils)\/v2\/|@coreui\//);
  }
});
