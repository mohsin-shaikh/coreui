import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import { findTailwindCssFiles } from './project';

const directories: string[] = [];

afterEach(async () => {
  await Promise.all(directories.splice(0).map((dir) => rm(dir, { recursive: true })));
});

describe('findTailwindCssFiles', () => {
  it('returns stylesheets that import Tailwind', async () => {
    const cwd = await mkdtemp(path.join(tmpdir(), 'coreui-cli-'));
    directories.push(cwd);
    await mkdir(path.join(cwd, 'app'));
    await writeFile(path.join(cwd, 'app/globals.css'), "@import 'tailwindcss';\n");
    await writeFile(path.join(cwd, 'app/other.css'), 'body { margin: 0; }\n');

    await expect(findTailwindCssFiles(cwd)).resolves.toEqual(['app/globals.css']);
  });
});
