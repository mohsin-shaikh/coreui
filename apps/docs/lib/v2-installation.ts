import { readFile } from 'node:fs/promises';
import { sourceFilePath } from '@/lib/source-file';

const v2Import = /^\.\/([a-z-]+)$/;
const corePackages = ['@ui-sdk/react', '@ui-sdk/core'];

export type InstallInfo = {
  /** npm packages to install, UI SDK first. */
  packages: string[];
  /** Other v2 components this one imports, in dependency order. */
  components: string[];
};

/** Every module specifier a file imports or re-exports from. */
export function importSpecifiers(source: string): string[] {
  const specifiers = new Set<string>();
  for (const match of source.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)) {
    specifiers.add(match[1]);
  }
  return [...specifiers];
}

/** Turns `@ui-sdk/react/select` into `@ui-sdk/react` and `lodash/get` into `lodash`. */
export function packageName(specifier: string): string | null {
  if (specifier.startsWith('.') || specifier.startsWith('@/')) return null;
  // Workspace packages, like `@coreui/utils`, are files the setup guide copies in.
  if (specifier.startsWith('@coreui/')) return null;
  if (specifier.startsWith('node:')) return null;
  const parts = specifier.split('/');
  return specifier.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0];
}

/** Packages every project already has, so they are never listed. */
const preinstalled = new Set(['react', 'react-dom']);

export function parseInstallInfo(source: string): InstallInfo {
  const packages = new Set<string>(corePackages);
  const components: string[] = [];

  for (const specifier of importSpecifiers(source)) {
    const component = specifier.match(v2Import)?.[1];
    if (component) {
      components.push(component);
      continue;
    }
    const name = packageName(specifier);
    if (name && !preinstalled.has(name)) packages.add(name);
  }

  return { packages: [...packages], components };
}

async function readComponent(name: string) {
  return readFile(sourceFilePath(`@coreui/ui/src/${name}.tsx`), 'utf8');
}

/**
 * Resolves what installing a v2 component takes, following the other v2
 * components it imports so their packages are listed too.
 */
export async function getInstallInfo(
  name: string,
  read: (name: string) => Promise<string> = readComponent,
): Promise<InstallInfo> {
  const packages = new Set<string>();
  const components: string[] = [];
  const seen = new Set<string>();

  async function visit(current: string) {
    if (seen.has(current)) return;
    seen.add(current);
    const info = parseInstallInfo(await read(current));
    info.packages.forEach((pkg) => packages.add(pkg));
    for (const dependency of info.components) await visit(dependency);
    if (current !== name) components.push(current);
  }

  await visit(name);
  return { packages: [...packages], components };
}
