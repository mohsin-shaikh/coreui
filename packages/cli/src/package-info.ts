import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export function getPackageInfo() {
  let dir = dirname(fileURLToPath(import.meta.url));

  while (true) {
    const candidate = join(dir, 'package.json');

    try {
      const json = JSON.parse(readFileSync(candidate, 'utf8')) as {
        name?: string;
        description?: string;
        version?: string;
      };

      if (json.name === '@coreui/cli') return json;
    } catch {
      // Keep walking until the package root.
    }

    const parent = dirname(dir);
    if (parent === dir) {
      throw new Error('Could not find the @coreui/cli package.json.');
    }
    dir = parent;
  }
}
