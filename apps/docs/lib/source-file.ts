import { join } from 'node:path';

/**
 * Where a docs `src` path lives on disk. Paths starting with a workspace
 * package name, like `@coreui/utils/src/cn.ts`, resolve through the package
 * link pnpm creates in node_modules; anything else is relative to the docs app.
 */
export function sourceFilePath(src: string): string {
  const root = /* turbopackIgnore: true */ process.cwd();
  return src.startsWith('@coreui/') ? join(root, 'node_modules', src) : join(root, src);
}
