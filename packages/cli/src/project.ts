import { readFile } from 'node:fs/promises';
import path from 'node:path';
import fg from 'fast-glob';

const PROJECT_SHARED_IGNORE = [
  '**/node_modules/**',
  '.next',
  'public',
  'dist',
  'build',
];

export async function findTailwindCssFiles(cwd: string) {
  const files = await fg('**/*.css', {
    cwd,
    deep: 3,
    ignore: PROJECT_SHARED_IGNORE,
  });

  const matches: string[] = [];

  for (const file of files) {
    const contents = await readFile(path.resolve(cwd, file), 'utf8');
    if (
      contents.includes('@tailwind base') ||
      contents.includes('@import "tailwindcss"') ||
      contents.includes("@import 'tailwindcss'")
    ) {
      matches.push(file);
    }
  }

  return matches;
}
