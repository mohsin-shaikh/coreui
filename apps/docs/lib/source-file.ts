import { join } from 'node:path';

/**
 * Where a docs `src` path lives on disk. Paths starting with a workspace
 * package name, like `@coreui/utils/src/cn.ts`, resolve through the package
 * link pnpm creates in node_modules; anything else is relative to the docs app.
 *
 * Keep `turbopackIgnore` inside each `join` call: Turbopack only honors it
 * there. On a separate `process.cwd()` it traces every file in the app.
 */
export function sourceFilePath(src: string): string {
  return src.startsWith('@coreui/')
    ? join(/* turbopackIgnore: true */ process.cwd(), 'node_modules', src)
    : join(/* turbopackIgnore: true */ process.cwd(), src);
}
