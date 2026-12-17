import { detect } from '@antfu/ni';

export type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun';

export const TAILWIND_DEV_DEPENDENCIES = [
  'tailwindcss@latest',
  '@tailwindcss/postcss@latest',
];

export function installDevArgs(manager: PackageManager, packages: string[]) {
  if (manager === 'npm') return ['i', '--save-dev', ...packages];
  if (manager === 'bun') return ['add', '-d', ...packages];
  return ['add', '-D', ...packages];
}

export async function getPackageManager(targetDir: string): Promise<PackageManager> {
  const packageManager = await detect({ programmatic: true, cwd: targetDir });

  if (packageManager === 'yarn@berry') return 'yarn';
  if (packageManager === 'pnpm@6') return 'pnpm';
  if (packageManager === 'bun') return 'bun';
  if (
    packageManager === 'npm' ||
    packageManager === 'pnpm' ||
    packageManager === 'yarn'
  ) {
    return packageManager;
  }

  return 'npm';
}
